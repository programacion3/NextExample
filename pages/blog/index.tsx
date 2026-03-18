import { useMemo, useState } from "react";
import DefaultLayout from "@/layouts/default";
import { ReusableTable } from "@/components/table/ReusableTable";
import { Spinner } from "@heroui/spinner";
import { Button } from "@heroui/button";
import { Card, CardBody } from "@heroui/card";

import {
  useGetCobranzaBBVAQuery,
  useGetDepositosBBVAQuery,
} from "@/store/features/bancoSlice";

import { Cobranza, Credit } from "@/types/credit";

type ViewType = "depositos" | "cobranza";

type DepositoRow = Credit & {
  id: string;
};

type CobranzaRow = Cobranza & {
  id: string;
};

const depositosColumns = [
  { key: "FechaDeposito", label: "FECHA" },
  { key: "Cuenta", label: "CUENTA" },
  { key: "Referencia", label: "REFERENCIA" },
  { key: "Referencia2", label: "REFERENCIA 2" },
  { key: "Concepto", label: "CONCEPTO" },
  { key: "Tipo", label: "TIPO" },
  { key: "Deposito", label: "DEPÓSITO" },
];

const cobranzaColumns = [
  { key: "Folio", label: "FOLIO" },
  { key: "Sucursal", label: "SUCURSAL" },
  { key: "Credito", label: "CRÉDITO" },
  { key: "Deposito", label: "DEPÓSITO" },
];

export default function DocsPage() {
  const [view, setView] = useState<ViewType>("depositos");
  const [fecha1] = useState("2026-01-05");
  const [fecha2] = useState("2026-01-09");

  const depositosQuery = useGetDepositosBBVAQuery(
    { fecha1, fecha2 },
    { skip: view !== "depositos" }
  );

  const cobranzaQuery = useGetCobranzaBBVAQuery(
    { fecha1, fecha2 },
    { skip: view !== "cobranza" }
  );

  const depositosRows: DepositoRow[] = useMemo(() => {
    if (!depositosQuery.data) return [];

    return depositosQuery.data.map((item: Credit, index: number) => ({
      id: `${item.Referencia}-${item.Referencia2}-${index}`,
      ...item,
    }));
  }, [depositosQuery.data]);

  const cobranzaRows: CobranzaRow[] = useMemo(() => {
    if (!cobranzaQuery.data) return [];

    return cobranzaQuery.data.map((item: Cobranza, index: number) => ({
      id: `${item.Credito}-${item.Folio}-${index}`,
      ...item,
    }));
  }, [cobranzaQuery.data]);

  const isLoading =
    view === "depositos" ? depositosQuery.isLoading : cobranzaQuery.isLoading;

  const isError =
    view === "depositos" ? depositosQuery.isError : cobranzaQuery.isError;

  const error =
    view === "depositos" ? depositosQuery.error : cobranzaQuery.error;

  const currentColumns =
    view === "depositos" ? depositosColumns : cobranzaColumns;

  const currentRows = view === "depositos" ? depositosRows : cobranzaRows;

  if (isLoading) {
    return (
      <DefaultLayout>
        <div className="flex items-center justify-center min-h-screen">
          <Spinner color="warning" size="lg" label="cargando" />
        </div>
      </DefaultLayout>
    );
  }

  if (isError) {
    return (
      <DefaultLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div>
            Error al cargar datos:{" "}
            {error && "status" in error ? String(error.status) : "Error desconocido"}
          </div>
        </div>
      </DefaultLayout>
    );
  }

  return (
    <DefaultLayout>
      <div className="flex flex-col gap-6">
        <Card className="border border-white/10 bg-white/5 backdrop-blur-xl">
          <CardBody className="flex flex-row gap-3">
            <Button
              color={view === "depositos" ? "warning" : "default"}
              variant={view === "depositos" ? "shadow" : "flat"}
              onPress={() => setView("depositos")}
            >
              Depósitos BBVA
            </Button>

            <Button
              color={view === "cobranza" ? "warning" : "default"}
              variant={view === "cobranza" ? "shadow" : "flat"}
              onPress={() => setView("cobranza")}
            >
              Cobranza BBVA
            </Button>
          </CardBody>
        </Card>

        <div>
          <ReusableTable
            ariaLabel={
              view === "depositos"
                ? "Tabla de depósitos BBVA"
                : "Tabla de cobranza BBVA"
            }
            columns={currentColumns}
            rows={currentRows}
            emptyContent={
              view === "depositos"
                ? "No hay depósitos en ese rango"
                : "No hay cobranza en ese rango"
            }
            renderCell={(row, columnKey) => {
              const value = row[columnKey as keyof typeof row];

              if (columnKey === "Deposito") {
                return new Intl.NumberFormat("es-MX", {
                  style: "currency",
                  currency: "MXN",
                }).format(Number(value ?? 0));
              }

              return String(value ?? "");
            }}
          />
        </div>
      </div>
    </DefaultLayout>
  );
}