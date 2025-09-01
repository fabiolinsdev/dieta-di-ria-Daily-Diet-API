import {knex} from "knex";

declare module 'knex/types/tablas' {
    export interface Tablas {
        user: {
            id: string
            name: string
            email: string
            created_at: string
            session_id?: string
        }
    }
}