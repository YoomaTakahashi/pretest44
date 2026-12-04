<template>
    <v-card :color="color" elevation="4" rounded="xl" class="mb-6 no-p pa-6">
        <div class="d-flex align-center">
            <v-icon :icon="icon" size="56" class="me-4"></v-icon>
            <div>
                <div class="text-headline-medium font-weight-bold">{{ title }}</div>
                <div class="text-body-medium" v-if="subtitle">{{ subtitle }}</div>
            </div>
        </div>
    </v-card>
</template>

<script setup lang="ts">
defineProps({
    title:String,
    subtitle:String,
    icon:String,
    color:{type:String,default:'blue-grey'}
})
</script>

<style scoped>

</style>