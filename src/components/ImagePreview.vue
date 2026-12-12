<script setup lang="ts">
import type { CssFilter } from '@/operations';

withDefaults(defineProps<{
    title: string;
    placeholder: string;
    src?: string;
    filter?: string;
}>(), {
    filter: 'none'
});
</script>

<template>
    <figure>
        <figcaption>{{ title }}</figcaption>
        <div class="image-frame">
            <img v-if="src" :src="src" :style="{filter}" :alt="title">
            <p v-else>{{ placeholder }}</p>
        </div>
    </figure>
</template>

<style scoped>
figure {
    display: flex;
    flex-direction: column;
    margin: 0;
    min-width: 0;
}

figcaption {
    font-weight: 600;
    margin-bottom: 6px;
}

.image-frame {
    display: grid;
    place-items: center;
    flex: 1;
    min-height: 180px;
    padding: 8px;
    background: white;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    overflow: hidden;
}

img {
    display: block;
    max-width: 100%;
    max-height: 380px;
    object-fit: contain;
}

p {
    color: #526071;
    text-align: center;
}
</style>