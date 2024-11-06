<template>
    <div v-if="shouldAppear" class="flex flex-col items-center bg-zinc-900 rounded-lg mt-5 w-[720px] p-3">
        <div class="flex items-center w-full">
            <UserPlus />
            <button class="bg-lime-300 text-black px-8 py-2 rounded-md hover:bg-lime-400 transition" @click="openModal">
                Adicionar Convidado
            </button>
        </div>

        <EmailModal v-if="isModalOpen" :travelers="travelers" @add-traveler="handleAddTraveler"
            @close-modal="isModalOpen = false" />

        <p v-if="showError && !travelers.length" class="text-red-500 mt-2">
            Por favor, insira ao menos um e-mail para confirmar a viagem.
        </p>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { UserPlus } from 'lucide-vue-next';
import EmailModal from './EmailModal.vue';

const props = defineProps<{
    travelers: string[],
    setTravelers: (input: string[]) => void
    shouldAppear: boolean
}>()

const isModalOpen = ref(false);
const showError = ref(false);
function openModal() {
    isModalOpen.value = true;
}
function handleAddTraveler(newEmail: string) {
    if (newEmail) {
        props.setTravelers([...props.travelers, newEmail]);
        showError.value = false;
    } else if (!props.travelers.length) {
        showError.value = true;
    }
}
</script>
