<template>
    <div v-if="shouldAppear" class="flex items-center bg-zinc-900 rounded-lg mt-5 w-[720px] p-3">
        <UserPlus />
        <input type="email" placeholder="Quem estará na viagem?"
            class="bg-transparent border-none outline-none text-white ml-2 flex-1" />
        <button class="bg-lime-300 text-black px-8 py-2 rounded-md hover:bg-lime-400 transition">
            Confirmar viagem
        </button>
    </div>
</template>

<script setup lang="ts">
import { UserPlus } from 'lucide-vue-next';

const props = defineProps<{
    travelers: string[],
    setTravelers: (input: string[]) => void
    shouldAppear: boolean
}>()
</script>