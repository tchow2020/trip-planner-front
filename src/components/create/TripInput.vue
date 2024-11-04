<template>
    <div class="flex items-center bg-zinc-900 rounded-lg mt-10 w-[720px] p-3">

        <MapPin />
        <input type="text" v-model="location" :disabled="trip ? true : false" placeholder="Para onde você vai?"
            class="bg-transparent border-none outline-none text-white ml-2 flex-1" />

        <div class="flex-1 flex justify-end">

            <div class="flex gap-3 items-center">
                <calendar />
                <!-- <Calendar v-model="value" :weekday-format="'short'" class="rounded-md border" /> -->
                <input type="text" v-model="date" :disabled="trip ? true : false" placeholder="Quando?"
                    class="bg-transparent border-none outline-none text-white w-28" />
            </div>
            <button @click="handleContinue()" :class="cn('bg-lime-300 text-black py-2 rounded-md transition w-48', {
                'bg-zinc-800 text-white': trip
            })">
                {{ !trip ? 'Continuar' : 'Alterar local/data' }}
            </button>

        </div>

    </div>
</template>

<script setup lang="ts">
import { MapPin, Calendar as calendar } from 'lucide-vue-next';
import type { TripInputData } from '@/@types/create';
import { Calendar } from "@/components/ui/calendar"
import { type DateValue, getLocalTimeZone, today } from '@internationalized/date'
import { type Ref, ref } from 'vue';
import { cn } from '@/lib/cn';

const props = defineProps<{
    trip: TripInputData | null,
    setTrip: (input: TripInputData | null) => void
}>()

const value = ref(today(getLocalTimeZone())) as Ref<DateValue>

const location = ref('');
//TODO: force it into Date format
const date = ref('');

const handleContinue = () => {
    //TODO: handle validation
    if (props.trip) {
        return props.setTrip(null)
    }
    props.setTrip({
        location: location.value,
        date: new Date(date.value)
    })
}
</script>