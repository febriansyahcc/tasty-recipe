<template>
    <button @click="$emit('clickButton')" :class="['btn rounded-pill', $attrs.class]" :type="type">
        <slot></slot>
    </button>
</template>

<script setup>
defineProps({
    type: { type: String, default: "submit" }
})
</script>
