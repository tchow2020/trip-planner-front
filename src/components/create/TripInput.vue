<template>
    <div class="flex items-center bg-zinc-900 rounded-lg mt-10 w-[720px] p-3">
        <MapPin />
        <input type="text" v-model="location" @input="handleInput" :disabled="!!trip" placeholder="Para onde você vai?"
            class="bg-transparent border-none outline-none text-white ml-2 flex-1" />

        <ul v-if="suggestions.length"
            class="absolute bg-zinc-300 text-black z-10 mt-1 w-100 max-h-100 overflow-auto shadow-md rounded-md">
            <li v-for="suggestion in suggestions" :key="suggestion.id" @click="selectLocation(suggestion)"
                class="px-4 py-2 cursor-pointer hover:bg-gray-100">
                {{ suggestion.name }}
            </li>
        </ul>

        <div class="flex justify-end">
            <div class="flex gap-3 items-center relative">
                <Popover v-if="!trip">
                    <PopoverTrigger as-child>
                        <button @click="toggleCalendar"
                            class="bg-transparent border-none outline-none text-white cursor-pointer flex gap-2 items-center mr-6"
                            :disabled="!!trip">
                            <CalendarIcon class="mr-2 h-4 w-4" />
                            {{ dateRangeText }}
                        </button>
                    </PopoverTrigger>
                    <PopoverContent class="w-auto p-0">
                        <RangeCalendar v-model="dateRange" initial-focus :number-of-months="2" />
                    </PopoverContent>
                </Popover>

                <button v-else class="text-white cursor-default flex gap-2 items-center mr-6">
                    <CalendarIcon class="mr-2 h-4 w-4" />
                    {{ dateRangeText }}
                </button>
            </div>

            <button @click="handleContinue" :class="cn('bg-lime-300 hover:bg-lime-400 text-black py-2 rounded-md transition w-48 flex items-center justify-center gap-2', {
                'bg-zinc-800 hover:bg-slate-800 text-white': trip
            })">
                <Settings2 class="h-4 w-4" />
                <span>{{ trip ? 'Alterar local/data' : 'Continuar' }}</span>
            </button>
        </div>
    </div>
</template>

<script setup lang="ts">
import { MapPin, Calendar as CalendarIcon, Settings2 } from 'lucide-vue-next';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { RangeCalendar } from '@/components/ui/range-calendar';
import { computed, ref, type Ref } from 'vue';
import { CalendarDate, DateFormatter, getLocalTimeZone } from '@internationalized/date';
import { cn } from '@/lib/cn';
import { fetchCitySuggestions } from '@/lib/geoApi';
import type { DateRange } from 'radix-vue';
import type { TripInputData } from '@/@types/create';

const props = defineProps<{
    trip: TripInputData | null;
    setTrip: (input: TripInputData | null) => void;
}>();

const showCalendar = ref(false);
const location = ref('');
const suggestions = ref([]);
const dateRange = ref<DateRange>({
    start: new CalendarDate(2024, 1, 20),
    end: new CalendarDate(2024, 1, 20).add({ days: 20 }),
}) as Ref<DateRange>;

const df = new DateFormatter('en-US', {
    dateStyle: 'medium',
});

const dateRangeText = computed(() => {
    return dateRange.value.start
        ? dateRange.value.end
            ? `${df.format(dateRange.value.start.toDate(getLocalTimeZone()))} - ${df.format(dateRange.value.end.toDate(getLocalTimeZone()))}`
            : df.format(dateRange.value.start.toDate(getLocalTimeZone()))
        : 'Quando?';
});
const toggleCalendar = () => {
    if (!props.trip) {
        showCalendar.value = !showCalendar.value;
    }
};
const handleContinue = () => {
    if (props.trip) {
        props.setTrip(null);
    } else {
        props.setTrip({
            location: location.value,
            dateRange: {
                start: dateRange.value.start ? dateRange.value.start.toDate(getLocalTimeZone()) : null,
                end: dateRange.value.end ? dateRange.value.end.toDate(getLocalTimeZone()) : null,
            },
        });
    }
};
const handleInput = async () => {
    const response = await fetchCitySuggestions(location.value);
    suggestions.value = response;
};
const selectLocation = (suggestion: { name: string; }) => {
    location.value = suggestion.name;
    suggestions.value = [];
}
</script>