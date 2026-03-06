import { DependencyList, useEffect, useState } from 'react';
import type { Observable } from 'rxjs';

export function useObservableState<T>(
  createObservable: () => Observable<T>,
  deps: DependencyList,
  initialValue: T
): T {
  const [value, setValue] = useState<T>(initialValue);

  useEffect(() => {
    const subscription = createObservable().subscribe({
      next: setValue,
      error: (error: unknown) => {
        console.error('Observable subscription failed', error);
      },
    });

    return () => {
      subscription.unsubscribe();
    };
  }, deps);

  return value;
}
