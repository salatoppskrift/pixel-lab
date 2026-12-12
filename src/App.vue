<script setup lang="ts">
import { computed, onBeforeMount, reactive, watch, ref, shallowRef } from 'vue';
import FilterPanel from './components/FilterPanel.vue';
import ImagePicker from './components/ImagePicker.vue';
import ImagePreview from './components/ImagePreview.vue';
import InstallButton from './components/InstallButton.vue';
import { createDefaultSettings, createFilterString, operations, type CssFilter } from './operations.ts';
import { loadSettings, saveSettings } from './settingsStorage.ts'
import { sampleImages, type SampleImage } from './sampleImages';
import { renderPng, downloadBlob } from './imageExports.ts';

const settings = reactive(createDefaultSettings());
const filterString = computed(() => createFilterString(settings));
watch(settings, () => {
  saveSettings(settings)
})

const
    image = shallowRef<HTMLImageElement | null>(null),
    imageName = ref(''),
    opening = ref(false),
    exporting = ref(false),
    error = ref('');

function revokeImageUrl(url: string) {
  if (url.startsWith('blob:')) URL.revokeObjectURL(url);
}

async function openImage(url: string, filename: string) {
  error.value = '';
  opening.value = true;

  try {
    const newImage = new Image();
    newImage.src = url;
    await newImage.decode;

    if (image.value) revokeImageUrl(image.value.src);
    image.value = newImage;
    imageName.value = filename;
  } catch {
    revokeImageUrl(url);
    error.value = 'Kunne ikke åpme bildet. Prøv en annen bildefil.';
  } finally {
    opening.value = false;
  }
}

function openFile(file: File) {
  return openImage(URL.createObjectURL(file), file.name);
}

function openSample(sample: SampleImage) {
  return openImage(sample.url, sample.filename);
}

function changeSetting(id: CssFilter, value: number) {
  settings[id] = value;
}

function resetFilters() {
  Object.assign(settings, createDefaultSettings());
}

async function exportImage() {
  if (!image.value) return;
  error.value = '';
  exporting.value = true;

  try {
    const fileName = imageName.value.replace(/\.[^.]+$/, '-redigert.png');
    const blob = await renderPng(image.value, filterString.value);
    downloadBlob(blob, fileName);
  } catch (cause) {
    error.value = cause instanceof Error ? cause.message : 'Kunne ikke eksportere dette av en eller annen grunn!';
  } finally {
    exporting.value = false;
  }
}

onBeforeMount(() => {
  if (image.value) revokeImageUrl(image.value.src);
});

</script>

<template>
  <main>
    <header>
      <h1>PixelLab!</h1>
      <sub>En liten bildeapp i Vue...</sub>
      <InstallButton></InstallButton>
    </header>
    
    <ImagePicker
      :samples="sampleImages"
      :disabled="opening || exporting" 
      @file-selected="openFile"
      @sample-selected="openSample"
    />
    <div class="toolbar">
      <p v-if="image" class="image-info">
        {{ imageName }} · {{ image.naturalWidth }} × {{ image.naturalHeight }} px
      </p>
      <button
        type="button"
        :disabled="!image || opening || exporting"
        @click="exportImage"
      >
        {{ exporting ? 'Eksporterer...' : 'Esporter PNG-en' }}
      </button>
    </div>

    <section class="pictures" aria-label="Bilder">
      <ImagePreview
        title="Original"
        :src="image?.src"
        placeholder="Velg et bilde for å starte denne saken!"
      />
      <ImagePreview
        title="Forhåndsvisning"
        :src="image?.src"
        :filter="filterString"
        placeholder="Og her viser vi effektene."
      />
    </section>
    

    <FilterPanel
      :operations="operations"
      :settings="settings"
      @setting-changed="changeSetting"
      @reset="resetFilters"
    />
    
  </main>
</template>

<style scoped>
.toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
    justify-content: flex-end;
    margin-top: 16px;
}

.image-info {
    margin: 0 auto 0 0;
}

.image-info, .filter-code {
    color: #526071;
    overflow-wrap: anywhere;
}

.error {
    color: #a12424;
}

.pictures {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
    margin: 18px 0;
}

@media (max-width: 600px) {
    .pictures {
        grid-template-columns: 1fr;
    }
}
</style>