<template>
  <main class="flex flex-col items-center justify-center w-screen h-screen">
    <Presentation />
    <TripLocationDate :trip="trip" :setTrip="updateTrip" />
    <TravelersInput :shouldAppear="doesTripExist()" :setTravelers="updateEmails" :travelers="emails" />
    <ServiceTerms />
  </main>
</template>

<script setup lang="ts">
import type { TripInputData, UserInputData } from '@/@types/create';
import Presentation from '@/components/create/Presentation.vue';
import ServiceTerms from '@/components/create/ServiceTerms.vue';
import TripLocationDate from '@/components/create/TripInput.vue';
import TravelersInput from '@/components/create/TravelersInput.vue';
import { ref } from 'vue';

const trip = ref<TripInputData | null>(null);
const emails = ref<string[]>([])
const userData = ref<UserInputData | null>(null)

const doesTripExist = () => { return trip.value !== null }

function updateTrip(input: TripInputData | null) {
  trip.value = input
}
function updateEmails(input: string[]) {
  emails.value = input
}
function updateUserData(input: UserInputData) {
  userData.value = input
}
</script>
