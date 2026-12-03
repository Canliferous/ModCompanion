import * as pathe from "pathe";
import fs from "fs/promises";
import os from "node:os";
import { S3ClientConfig } from "@aws-sdk/client-s3";
import { Logger } from "./CoreLogSystem.js";
import * as Shared from "mod_companion_shared";
import { existsSync } from "fs";
import * as z from "zod";

const AppConfigFileSchema = z.object({
    project: z.string(),
});

type AppConfigFile = z.infer<typeof AppConfigFileSchema>;

const ProjectConfigFileSchema = z.object({
    root: z.optional(z.string()),
    searchPath: z.optional(z.string()),
    steamAppId: z.optional(z.coerce.number()),
    launcherName: z.optional(z.string()),
    assetDefaults: z.optional(
        z.object({
            vtfOptions: z.optional(z.object<Shared.Vtf.SharedVtfCreateOptions>()),
        }),
    ),
    artifactCloud: z.optional(
        z.object({
            s3: z.object({
                clientConfig: z.object<S3ClientConfig>(),
                bucket: z.string(),
                mapsPrefix: z.string(),
            }),
        }),
    ),
    assetDiscovery: z.optional(
        z.object({
            contentInclude: z.optional(z.array(z.string())),
        }),
    ),
    conversionAgent: z.optional(
        z.object({
            autoConvertPaths: z.optional(z.array(z.string())),
        }),
    ),
});

type ProjectConfigFile = z.infer<typeof ProjectConfigFileSchema>;

let config: Shared.AppConfig.AppConfig = null!;

export const ConfigSystem = {
    getAppConfig(): Shared.AppConfig.AppConfig {
        return config;
    },

    async savePaths(paths: Record<string, string>): Promise<boolean> {
        const projectConfig = await _loadProjectConfig();

        if (!projectConfig) return false;

        try {
            const rawCfg = await fs.readFile(projectConfig.cfgPath, "utf-8");
            const cfgAny = JSON.parse(rawCfg);

            cfgAny.paths = { ...paths };

            await fs.writeFile(
                projectConfig.cfgPath,
                JSON.stringify(cfgAny, null, 4),
                "utf-8",
            );

            config = { ...config, ...paths } as Shared.AppConfig.AppConfig;

            return true;
        } catch (e) {
            Logger.error(Shared.Log.Channel.MainSystems, "Error saving project paths", e);
            return false;
        }
    },

    async initConfigSystem(): Promise<boolean> {
        const projectConfig = await _loadProjectConfig();

        if (projectConfig === undefined) {
            Logger.error(Shared.Log.Channel.MainSystems, "No project config found. Qutting");
            return false;
        }

        const cfg = _createConfig(projectConfig.cfg, projectConfig.cfgPath);
        if (!cfg) return false;

        config = cfg;
        return true;
    },
};

function _createConfig(c: ProjectConfigFile, cfgPath: string): Shared.AppConfig.AppConfig | undefined {
    if (!c.root) {
        return undefined;
    }
    if (!c.searchPath) {
        return undefined;
    }

    const root = pathe.resolve(pathe.join(pathe.dirname(cfgPath), c.root));
    return {
        gameName: c.searchPath,
        rootPath: root,
        contentPath: pathe.join(root, c.searchPath),
        gamePath: pathe.join(root, c.searchPath),
        gameRootPath: pathe.join(root),

        textureSourcePath: pathe.join(root, c.searchPath, "materialsrc"),
        textureOutputPath: pathe.join(root, c.searchPath, "materials"),
        modelSourcePath: pathe.join(root, c.searchPath, "modelsrc"),
        modelOutputPath: pathe.join(root, c.searchPath, "models"),
        mapSourcePath: pathe.join(root, c.searchPath, "maps"),
        mapOutputPath: pathe.join(root, c.searchPath, "maps"),
        scriptsPath: pathe.join(root, c.searchPath, "scripts"),

        studioMdlPath: _buildBinaryPath(root, "studiomdl"),
        hlmvPath: _buildBinaryPath(root, "hlmv", true),
        hammerPath: _buildBinaryPath(root, "hammer", true),
        faceposerPath: _buildBinaryPath(root, "hlfaceposer", true),
        mdlInfoPath: _buildBinaryPath(root, "mdlinfo"),
        gameExePath: _buildBinaryPath(root, c.launcherName ?? "momentum"),

        vbspExePath: _buildBinaryPath(root, "vbsp"),
        postcompilerExePath: pathe.join(root, "bin/win64/postcompiler/postcompiler.exe"),
        vvisExePath: _buildBinaryPath(root, "vvis"),
        vradExePath: _buildBinaryPath(root, "vrad"),

        vbspArgs: `-report -game ${c.searchPath}`,
        postcompilerArgs: "--nopack",
        vvisArgs: `-report -game ${c.searchPath}`,
        vradArgs: `-report -PortalTraversalLighting -textureshadows -StaticPropLighting -StaticPropPolys -game ${c.searchPath}`,
        cubemapArgs: "-buildcubemaps -novid -windowed -w 800 -h 600 -condebug -bordered",

        assetDefaults: c.assetDefaults as Shared.AppConfig.AppConfigAssetDefaults,
        artifactCloud: c.artifactCloud,

        assetDiscovery: {
            contentInclude: _transformAssetContentIncludePaths(c.assetDiscovery?.contentInclude, c.searchPath),
        },

        conversionAgent: {
            autoConvertPaths: _transformAssetContentIncludePaths(c.conversionAgent?.autoConvertPaths, c.searchPath),
        },
    };
}

function _buildBinaryPath(root: string, binaryName: string, proton?: boolean): string {
    const platform = os.platform();
    if (platform === "linux" && !proton) {
        return pathe.join(root, "bin/linux64", binaryName);
    }

    if (platform === "win32" || proton) {
        return pathe.join(root, "bin/win64", binaryName + ".exe");
    }

    return pathe.join(root, binaryName);
}

function _getAppConfigPath(): string {
    return pathe.normalize("./appconfig.json");
}

async function _loadAppConfig(): Promise<AppConfigFile | undefined> {
    const cfgPath = _getAppConfigPath();
    try {
        const rawCfg = await fs.readFile(cfgPath, "utf-8");
        const cfgAny = JSON.parse(rawCfg);
        const parsedCfg = AppConfigFileSchema.safeParse(cfgAny);
        if (!parsedCfg.success) {
            Logger.error(Shared.Log.Channel.MainSystems, `Failed to parse ${cfgPath}`, parsedCfg.error.message);
            return undefined;
        }

        return parsedCfg.data;
    } catch (e) {
        Logger.error(Shared.Log.Channel.MainSystems, "Error loading app config", e);
        return undefined;
    }
}

async function _loadProjectConfig(): Promise<{ cfg: ProjectConfigFile; cfgPath: string } | undefined> {
    const appConfig = await _loadAppConfig();
    if (!appConfig) {
        Logger.error(Shared.Log.Channel.MainSystems, "Error loading project config. App config is missing");
        return undefined;
    }

    const projectConfigPath = pathe.resolve(appConfig?.project);
    if (!existsSync(projectConfigPath)) {
        Logger.error(Shared.Log.Channel.MainSystems, `Project config '${projectConfigPath}' does not exist`);
        return undefined;
    }

    try {
        const stat = await fs.stat(projectConfigPath);
        if (!stat.isFile()) {
            Logger.error(
                Shared.Log.Channel.MainSystems,
                `Project config '${projectConfigPath}' is a directory. Must be a file path. Probably called projectconfig.json`,
            );
            return undefined;
        }

        const rawCfg = await fs.readFile(projectConfigPath, "utf8");

        const cfgAny = JSON.parse(rawCfg);

        if (!cfgAny.root || typeof cfgAny.root !== "string") {
            Logger.error(Shared.Log.Channel.MainSystems, "Error loading project config. root property not set");
            return undefined;
        }

        if (!cfgAny.searchPath || typeof cfgAny.searchPath !== "string") {
            Logger.error(Shared.Log.Channel.MainSystems, "Error loading project config. searchPath property not set");
            return undefined;
        }

        return { cfg: cfgAny as ProjectConfigFile, cfgPath: projectConfigPath };
    } catch (e) {
        Logger.error(Shared.Log.Channel.MainSystems, "Error loading project config", e);
        return undefined;
    }
}

function _transformAssetContentIncludePaths(paths: string[] | undefined, searchPath: string): string[] | undefined {
    if (paths === undefined) return undefined;
    return paths.map((p) => pathe.join(searchPath, p));
}
