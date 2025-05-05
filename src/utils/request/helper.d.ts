/**
 * 深层递归所有属性为可选
 */
type DeepPartial<T> = T extends object ? { [P in keyof T]?: DeepPartial<T[P]>; } : T;

/**
 * 深层递归所有属性为只读
 */
type DeepReadonly<T> = { readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P]; };

/**
 * 任意类型的异步函数
 */
type AnyPromiseFunction<T extends any[] = any[], R = void> = (...arg: T) => Promise<R>;

/**
 * 任意类型的普通函数
 */
type AnyNormalFunction<T extends any[] = any[], R = void> = (...arg: T) => R;

/**
 * 任意类型的函数
 */
type AnyFunction<T extends any[] = any[], R = void> = | AnyNormalFunction<T, R> | AnyPromiseFunction<T, R>;

/**
 * T | null 包装
 */
type Nullable<T> = T | null;

/**
 * T | Not null 包装
 */
type NonNullable<T> = T extends null | undefined ? never : T;

/**
 * 字符串类型对象
 */
type Recordable<T = any> = Record<string, T>;

/**
 * 字符串类型对象（只读）
 */
type ReadonlyRecordable<T = any> = { readonly [key: string]: T; };

/**
 * setTimeout 返回值类型
 */
type TimeoutHandle = ReturnType<typeof setTimeout>;

/**
 * setInterval 返回值类型
 */
type IntervalHandle = ReturnType<typeof setInterval>;

/**
 * 可能是一个 getter 函数
 * (React 中没有 ComputedRef 概念，简化处理)
 */
type MaybeReadonlyRef<T> = (() => T);

/**
 * 可能是一个值或 getter 函数
 * (React 中没有 ComputedRef/MaybeRef 概念，简化处理)
 */
type MaybeComputedRef<T> = MaybeReadonlyRef<T> | T;

/**
 * 合并两个对象类型
 */
type Merge<O extends object, T extends object> = { [K in keyof O | keyof T]: K extends keyof T ? T[K] : K extends keyof O ? O[K] : never; };

/**
 * 合并多个对象类型
 */
type MergeAll<T extends object[], R extends object = Record<string, any>, > = T extends [infer F extends object, ...infer Rest extends object[]] ? MergeAll<Rest, Merge<R, F>> : R;

/**
 * 事件发射器类型
 * (React 中通常使用回调函数而非 emit)
 */
type EventHandler<T = any> = (event: T) => void;

/**
 * 可能是 Promise 或普通值
 */
type MaybePromise<T> = Promise<T> | T;

export type {
  AnyFunction,
  AnyNormalFunction,
  AnyPromiseFunction,
  DeepPartial,
  DeepReadonly,
  EventHandler,
  IntervalHandle,
  MaybeComputedRef,
  MaybePromise,
  MaybeReadonlyRef,
  Merge,
  MergeAll,
  NonNullable,
  Nullable,
  ReadonlyRecordable,
  Recordable,
  TimeoutHandle,
};
