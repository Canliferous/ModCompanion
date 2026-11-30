<template>
    <UDropdownMenu
        :items="itemsTools"
        size="sm"
        :ui="{ content: 'min-w-40' }"
        :content="{
            align: 'start',
        }"
    >
        <UButton size="sm" label="Settings" variant="link" />
    </UDropdownMenu>
</template>

<script setup lang="ts">
import { AppDesign } from "~/design/AppDesign.js";
import { DropdownMenuItem } from "@nuxt/ui/components/DropdownMenu.vue.js";
import { getAppConfig } from "~/renderer-config.js";
import * as Shared from "mod_companion_shared";
import { TakeOverId, useTakeOverStore } from "~/store/TakeOverStore.js";

const takeOverStore = useTakeOverStore();


const itemsTools = computed<DropdownMenuItem[][]>(() => [
    [
        {
            label: "Pathways",
            onSelect(e) {
                takeOverStore.open(TakeOverId.Pathways);
            },
        },
        {
            label: "Open console",
            onSelect(e) {
                takeOverStore.open(TakeOverId.MessageLog);
            },
        },
        {
            type: "separator",
        },
        {
            label: "Developer Tools",
            onSelect(e) {
                takeOverStore.open(TakeOverId.DevTools);
            },
        },
    ],
]);
</script>

<style scoped></style>
