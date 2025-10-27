export type PageSize = 10 | 20 | 50

export interface PaginationParams {
    page: number
    pageSize: PageSize
}

export interface PaginatedResult<T> {
    items: T[]
    total: number
    page: number
    pageSize: PageSize
    totalPages: number
} 