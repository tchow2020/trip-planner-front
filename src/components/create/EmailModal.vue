<template>
    <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div class="bg-zinc-900 p-6 rounded-lg w-[500px] flex flex-col items-center shadow-lg">

            <div class="flex justify-between items-center w-full">
                <h2 class="text-white text-lg font-semibold">Selecionar convidados</h2>
                <button @click="$emit('close-modal')" class="text-gray-400 hover:text-white text-xl font-semibold">
                    &times;
                </button>
            </div>

            <p class="text-gray-400 text-sm mt-1">
                Os convidados irão receber e-mails para confirmar a participação na viagem.
            </p>

            <div class="flex flex-wrap gap-2 mt-4 w-full">
                <div v-for="(email, index) in travelers" :key="index"
                    class="flex items-center bg-gray-700 text-white px-3 py-1 rounded-full">
                    {{ email }}
                    <button @click="removeTraveler(index)"
                        class="ml-2 text-white-400 hover:text-slate-800 font-semibold">
                        &times;
                    </button>
                </div>
            </div>

            <div class="flex items-center w-full mt-4 bg-zinc-950 rounded">
                <AtSign class="text-gray-400 ml-2 w-5 h-5" />

                <input type="email" placeholder="Digite o e-mail do convidado" v-model="newTraveler"
                    class="bg-zinc-950 text-white p-2 rounded-l-none w-full outline-none border-none ml-2" />

                <button @click="addTraveler"
                    class="bg-lime-300 text-black px-4 h-8 rounded hover:bg-lime-400 transition flex items-center justify-center -translate-x-3">
                    Convidar <span class="ml-1">+</span>
                </button>
            </div>

            <p v-if="showError" class="text-red-500 mt-2 text-sm w-full text-left">
                Por favor, insira um e-mail válido.
            </p>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, defineEmits } from 'vue';
import { AtSign } from 'lucide-vue-next';

const emits = defineEmits(['add-traveler', 'close-modal']);
const travelers = ref<string[]>([]);
const newTraveler = ref('');
const showError = ref(false);
function addTraveler() {
    if (newTraveler.value.trim() && validateEmail(newTraveler.value)) {
        travelers.value.push(newTraveler.value.trim());
        emits('add-traveler', newTraveler.value.trim());
        newTraveler.value = '';
        showError.value = false;
    } else {
        showError.value = true;
    }
}
function removeTraveler(index: number) {
    travelers.value.splice(index, 1);
}
function validateEmail(email: string) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}
</script>