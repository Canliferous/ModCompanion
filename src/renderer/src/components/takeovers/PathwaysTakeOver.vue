<template>
    <TakeOver :id="TakeOverId.Pathways" full>
        <div class="p-4 grid content-start gap-2 h-full overflow-y-scroll">
            <UFormField label="Automatic Game Path Thingor">
                <div class="flex items-center gap-2">
                    <UInput v-model="paths.automaticFind" placeholder="Game Root Dir" class="w-1/3" />
                    <UButton :icon="AppDesign.Icons.Panel_FileBrowser" class="shrink-0" @click="handleSelectFolder('automaticFind')"  />
                </div>
            </UFormField>

            <UFormField label="Game Folder paths">
                <div class="flex flex-col gap-2">
                    <div class="flex items-center gap-2">
                        <UInput v-model="paths.gameName" placeholder="gameName" class="w-1/3" />
                        <UButton :icon="AppDesign.Icons.Panel_FileBrowser" class="shrink-0" @click="handleSelectFolder('gameName')" />
                    </div>
                    <div class="flex items-center gap-2">
                        <UInput v-model="paths.rootPath" placeholder="root" class="w-1/3" />
                        <UButton :icon="AppDesign.Icons.Panel_FileBrowser" class="shrink-0" @click="handleSelectFolder('rootPath')" />
                    </div>
                    <div class="flex items-center gap-2">
                        <UInput v-model="paths.contentPath" placeholder="content" class="w-1/3" />
                        <UButton :icon="AppDesign.Icons.Panel_FileBrowser" class="shrink-0" @click="handleSelectFolder('contentPath')" />
                    </div>
                    <div class="flex items-center gap-2">
                        <UInput v-model="paths.gamePath" placeholder="game" class="w-1/3" />
                        <UButton :icon="AppDesign.Icons.Panel_FileBrowser" class="shrink-0" @click="handleSelectFolder('gamePath')" />
                    </div>
                    <div class="flex items-center gap-2">
                        <UInput v-model="paths.gameRootPath" placeholder="gameRoot" class="w-1/3" />
                        <UButton :icon="AppDesign.Icons.Panel_FileBrowser" class="shrink-0" @click="handleSelectFolder('gameRootPath')" />
                    </div>
                </div>
            </UFormField>

            <UFormField label="Content Folder paths">
                <div class="flex flex-col gap-2">
                    <div class="flex items-center gap-2">
                        <UInput v-model="paths.textureSourcePath" placeholder="textureSource" class="w-1/3" />
                        <UButton :icon="AppDesign.Icons.Panel_FileBrowser" class="shrink-0" @click="handleSelectFolder('textureSourcePath')" />
                    </div>
                    <div class="flex items-center gap-2">
                        <UInput v-model="paths.textureOutputPath" placeholder="textureOutput" class="w-1/3" />
                        <UButton :icon="AppDesign.Icons.Panel_FileBrowser" class="shrink-0" @click="handleSelectFolder('textureOutputPath')" />
                    </div>
                    <div class="flex items-center gap-2">
                        <UInput v-model="paths.modelSourcePath" placeholder="modelSource" class="w-1/3" />
                        <UButton :icon="AppDesign.Icons.Panel_FileBrowser" class="shrink-0" @click="handleSelectFolder('modelSourcePath')" />
                    </div>
                    <div class="flex items-center gap-2">
                        <UInput v-model="paths.modelOutputPath" placeholder="modelOutput" class="w-1/3" />
                        <UButton :icon="AppDesign.Icons.Panel_FileBrowser" class="shrink-0" @click="handleSelectFolder('modelOutputPath')" />
                    </div>
                    <div class="flex items-center gap-2">
                        <UInput v-model="paths.mapSourcePath" placeholder="mapSource" class="w-1/3" />
                        <UButton :icon="AppDesign.Icons.Panel_FileBrowser" class="shrink-0" @click="handleSelectFolder('mapSourcePath')" />
                    </div>
                    <div class="flex items-center gap-2">
                        <UInput v-model="paths.mapOutputPath" placeholder="mapOutput" class="w-1/3" />
                        <UButton :icon="AppDesign.Icons.Panel_FileBrowser" class="shrink-0" @click="handleSelectFolder('mapOutputPath')" />
                    </div>
                    <div class="flex items-center gap-2">
                        <UInput v-model="paths.scriptsPath" placeholder="scripts" class="w-1/3" />
                        <UButton :icon="AppDesign.Icons.Panel_FileBrowser" class="shrink-0" @click="handleSelectFolder('scriptsPath')" />
                    </div>
                </div>
            </UFormField>

            <UFormField label="Tool Paths">
                <div class="flex flex-col gap-2">
                    <div class="flex items-center gap-2">
                        <UInput v-model="paths.studioMdlPath" placeholder="studioMdl" class="w-1/3" />
                        <UButton :icon="AppDesign.Icons.Panel_FileBrowser" class="shrink-0" @click="handleSelectFile('studioMdlPath')" />
                    </div>
                    <div class="flex items-center gap-2">
                        <UInput v-model="paths.hlmvPath" placeholder="hlmv" class="w-1/3" />
                        <UButton :icon="AppDesign.Icons.Panel_FileBrowser" class="shrink-0" @click="handleSelectFile('hlmvPath')" />
                    </div>
                    <div class="flex items-center gap-2">
                        <UInput v-model="paths.hammerPath" placeholder="hammer" class="w-1/3" />
                        <UButton :icon="AppDesign.Icons.Panel_FileBrowser" class="shrink-0" @click="handleSelectFile('hammerPath')" />
                    </div>
                    <div class="flex items-center gap-2">
                        <UInput v-model="paths.faceposerPath" placeholder="faceposer" class="w-1/3" />
                        <UButton :icon="AppDesign.Icons.Panel_FileBrowser" class="shrink-0" @click="handleSelectFile('faceposerPath')" />
                    </div>
                    <div class="flex items-center gap-2">
                        <UInput v-model="paths.mdlInfoPath" placeholder="mdlInfo" class="w-1/3" />
                        <UButton :icon="AppDesign.Icons.Panel_FileBrowser" class="shrink-0" @click="handleSelectFile('mdlInfoPath')" />
                    </div>
                    <div class="flex items-center gap-2">
                        <UInput v-model="paths.gameExePath" placeholder="gameExe" class="w-1/3" />
                        <UButton :icon="AppDesign.Icons.Panel_FileBrowser" class="shrink-0" @click="handleSelectFile('gameExePath')"  />
                    </div>
                </div>
            </UFormField>

            <UFormField label="Compile Paths">
                <div class="flex flex-col gap-2">
                    <div class="flex items-center gap-2">
                        <UInput v-model="paths.vbspExePath" placeholder="vbsp" class="w-1/3" />
                        <UButton :icon="AppDesign.Icons.Panel_FileBrowser" class="shrink-0" @click="handleSelectFolder('automaticFind')" />
                    </div>
                    <div class="flex items-center gap-2">
                        <UInput v-model="paths.postcompilerExePath" placeholder="postcompiler" class="w-1/3" />
                        <UButton :icon="AppDesign.Icons.Panel_FileBrowser" class="shrink-0" @click="handleSelectFolder('automaticFind')" />
                    </div>
                    <div class="flex items-center gap-2">
                        <UInput v-model="paths.vvisExePath" placeholder="vvis" class="w-1/3" />
                        <UButton :icon="AppDesign.Icons.Panel_FileBrowser" class="shrink-0" @click="handleSelectFolder('automaticFind')"  />
                    </div>
                    <div class="flex items-center gap-2">
                        <UInput v-model="paths.vradExePath" placeholder="vrad" class="w-1/3" />
                        <UButton :icon="AppDesign.Icons.Panel_FileBrowser" class="shrink-0" @click="handleSelectFolder('automaticFind')" />
                    </div>
                </div>
            </UFormField>

            <UCollapsible>
                <UButton label="Show Project Config" />
                <template #content>
                    <MTextArea class="w-200">{{ cfgString }}</MTextArea>
                </template>
                <UButton
                    label="Save ProjectConfig"
                    icon="i-lucide-save"
                    @click="saveAppConfig"
                />
            </UCollapsible>
        </div>
    </TakeOver>
</template>


<script setup lang="ts">
import { TakeOverId } from "~/store/TakeOverStore.js";
import { AppDesign } from "~/design/AppDesign.js";
import { Logger } from "~/logger.js";
import * as Shared from "mod_companion_shared";
import { configInitializedEvent } from "~/renderer-config.js";

const cfgString = ref("");
configInitializedEvent.on((payload) => {
    cfgString.value = JSON.stringify(payload, null, 4);
});

// should it be done in a better way idk but im dumb / maybe better in abother area
// this will be something like added to the end of projectconfig when save and store here for idk things
const paths = reactive({
    automaticFind: "",
    gameName: "",
    rootPath: "",
    contentPath: "",
    gamePath: "",
    gameRootPath: "",
    textureSourcePath: "",
    textureOutputPath: "",
    modelSourcePath: "",
    modelOutputPath: "",
    mapSourcePath: "",
    mapOutputPath: "",
    scriptsPath: "",
    studioMdlPath: "",
    hlmvPath: "",
    hammerPath: "",
    faceposerPath: "",
    mdlInfoPath: "",
    gameExePath: "",
    vbspExePath: "",
    postcompilerExePath: "",
    vvisExePath: "",
    vradExePath: "",
});

async function handleSelectFolder(target: keyof typeof paths): Promise<void>{
    const folder = await window.electronAPI.fileBrowser.selectFolder();
    if (folder) paths[target] = folder;
}

async function handleSelectFile(target: keyof typeof paths): Promise<void>{
    const folder = await window.electronAPI.fileBrowser.selectFile();
    if (folder) paths[target] = folder;
}

async function saveAppConfig(): Promise<void> {
    try {
        const saved = await window.electronAPI.config.save({ ...paths });

        if (saved) {
            const config = await window.electronAPI.config.get();
            cfgString.value = JSON.stringify(config, null, 4);
            Logger.info(Shared.Log.Channel.Generic, "Yay Saved");
        } else {
            Logger.warning(Shared.Log.Channel.Generic, "Nope failed");
        }
    } catch (error) {
        Logger.error(Shared.Log.Channel.Generic, "Nope error", error);
    }
}

</script>

<style scoped></style>
