import { Button } from "@heroui/button";

import { title } from "@/components/primitives";
import DefaultLayout from "@/layouts/default";
import {
  decrement,
  increment,
  incrementByAmount,
  reset,
} from "@/store/features/counterSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

export default function DocsPage() {
  const dispatch = useAppDispatch();
  const counter = useAppSelector((state) => state.counter.value);

  return (
    <DefaultLayout>
      <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
        <div className="inline-block max-w-lg text-center justify-center">
          <h1 className={title()}>Redux Toolkit listo</h1>
          <p className="mt-4 text-default-500">
            Contador global de ejemplo:{" "}
            <span className="font-semibold">{counter}</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button color="primary" onPress={() => dispatch(increment())}>
            Incrementar
          </Button>
          <Button
            color="secondary"
            onPress={() => dispatch(incrementByAmount(5))}
          >
            Sumar 5
          </Button>
          <Button color="warning" onPress={() => dispatch(decrement())}>
            Restar
          </Button>
          <Button variant="bordered" onPress={() => dispatch(reset())}>
            Reiniciar
          </Button>
        </div>
      </section>
    </DefaultLayout>
  );
}
