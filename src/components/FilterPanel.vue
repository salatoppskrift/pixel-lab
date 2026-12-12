<script setup lang="ts">
import type { CssFilter, FilterOperation, FilterSettings } from '../operations';

defineProps<{
    operations: readonly FilterOperation[],
    settings: Readonly<FilterSettings>
}>();

const emit = defineEmits<{
    'setting-changed': [id: CssFilter, value: number]
    'reset': []
}>();

function changeToggle(id: CssFilter, event: Event) {
    const input = event.currentTarget as HTMLInputElement;
    emit('setting-changed', id, input.checked ? 100 : 0);
}

function changeRange(id: CssFilter, event: Event) {
    const input = event.currentTarget as HTMLInputElement;
    emit('setting-changed', id, input.valueAsNumber);
}
</script>
<template>
    <fieldset>
        <legend>Effekter</legend>
        <div v-for="operation in operations" :key="operation.id">
            <label v-if="operation.control === 'toggle'" class="toggle">
                <input 
                    type="checkbox" 
                    :checked="settings[operation.id] === 100"
                    @click="changeToggle(operation.id, $event)"
                >
                    {{ operation.label }}
                </input>
            </label>
            <label v-else class="range">
                <span>{{ operation.label }}: {{ settings[operation.id] }}{{ operation.unit }}</span>
                <input
                    type="range" 
                    :min="operation.min" 
                    :max="operation.max" 
                    :step="operation.step"
                    :value="settings[operation.id]"
                    @input="changeRange(operation.id, $event)"
                >
            </label>
        </div>
        <button type="button" @click="emit('reset')">Tilbakestill</button>
    </fieldset>
</template>

<style scoped>
fieldset {
    display: grid;
    gap: 10px;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    background: white;
    padding: 16px;
    margin: 0;
    min-width: 0;
}

legend {
    font-weight: 600;
}

button {
    justify-self: start;
}

.toggle {
    display: flex;
    align-items: center;
    gap: 8px;
}

.range {
    display: grid;
    grid-template-columns: 150px minmax(0, 240px);
    align-items: center;
    gap: 12px;
}

@media (max-width: 600px) {
    .range {
        grid-template-columns: 1fr;
        gap: 4px;
    }
}
</style>