export interface LoadableState<T> {
    value: T | null;
    loading: boolean;
    error: string | null;
}