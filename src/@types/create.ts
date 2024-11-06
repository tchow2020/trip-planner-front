export type TripInputData = {
    location: string
    dateRange?: {
        start?: Date | null;
        end?: Date | null;
    }
}

export type UserInputData = {
    fullName: string
    email: string
}