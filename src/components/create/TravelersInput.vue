<template>
    <div v-if="shouldAppear" class="flex flex-col bg-zinc-900 rounded-lg mt-5 w-[720px] p-5">
        <div class="flex items-center justify-between w-full">
            <div class="flex items-center space-x-2 flex-1">
                <UserPlus />
                <input type="text" placeholder="Quem estará na viagem?"
                    class="bg-transparent text-white placeholder-gray-400 w-full focus:outline-none" />
            </div>
            <button class="bg-lime-300 text-black px-7 py-2 rounded-md hover:bg-lime-400 transition ml-4"
                @click="openModal">
                Confirmar viagem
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
import { UserPlus, Settings2 } from 'lucide-vue-next';
import EmailModal from './EmailModal.vue';

const props = defineProps<{
    travelers: string[],
    setTravelers: (input: string[]) => void
    shouldAppear: boolean
}>();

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