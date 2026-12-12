<script setup lang="ts">
import { onMounted, onBeforeMount, shallowRef } from 'vue';

type Outcome = { 
    outcome: 
    | 'accepted' 
    | 'dismissed' 
};

interface InstallPromptEvent extends Event {
    prompt(): Promise<Outcome>;
}

const installPrompt = shallowRef<InstallPromptEvent | null>(null);

function rememberPrompt(event: Event) {
    event.preventDefault();
    installPrompt.value = event as InstallPromptEvent;
}

function clearPrompt() {
    installPrompt.value = null;
}

async function installApp() {
    const event = installPrompt.value;
    if (!event) return;

    clearPrompt();

    try {
        const result = await event.prompt();
        console.log('Installasjonsvalg:', result.outcome);
    } catch(error) {
        console.warn('Kunne ikke åpne installasjonsdialog', error);
    }
}

onMounted(() => {
    window.addEventListener('beforeinstallprompt', rememberPrompt);
    window.addEventListener('addinstalled', clearPrompt);
})
</script>

<template>
    <button
        v-if="installPrompt"
        type="button"
        @click="installApp"
    >
        Installer PixeLab
    </button>
</template>