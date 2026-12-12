<script setup lang="ts">
    import type { SampleImage } from '../sampleImages';

    defineProps<{
        samples: readonly SampleImage[];
        disabled: boolean;
    }>();

    const emit = defineEmits<{
        'file-selected': [ file: File ],
        'sample-selected': [ sample: SampleImage ]
    }>();

    function selectFile(event: Event) {
        const input = event.currentTarget as HTMLInputElement;
        const file = input.files?.[0];
        input.value = '';
        if (file) emit('file-selected', file);
    }
</script>
<template>
    <section class="class-picker" aria-label="Velg bilde">
        <label class="file-picker">
            Åpne et eget bilde
            <input type="file"
                accept="image/*"
                :disabled="disabled"
                @change="selectFile"
            />
        </label>
        <div>
            <p class="sample-heading">... Eller velg et eksempelbilde:</p>
            <div class="samples">
                <button
                    v-for="sample in samples" 
                    :key="sample.filename"
                    type="button"
                    :disabled="disabled"
                    @click="emit('sample-selected', sample)"
                >
                    <img :src="sample.url" :alt="sample.name"/>
                    <span> {{ sample.name }} </span>
                </button>
            </div>
        </div>
    </section>
</template>

<style scoped>
.image-picker {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 16px 28px;
}

.file-picker {
    display: grid;
    gap: 4px;
    min-width: 0;
    font-weight: 600;
}

input[type="file"] {
    max-width: 100%;
}

.sample-heading {
    margin: 0 0 6px;
    font-weight: 600;
}

.samples {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.samples button {
    display: grid;
    gap: 4px;
    width: 104px;
    padding: 5px;
    background: white;
    color: #202b3b;
    border-color: #cbd5e1;
    font-size: 0.8rem;
}

.samples button:hover:not(:disabled) {
    border-color: #344966;
    background: #e8f0f9;
}

.samples img {
    width: 100%;
    aspect-ratio: 3 / 2;
    object-fit: cover;
    border-radius: 3px;
}
</style>