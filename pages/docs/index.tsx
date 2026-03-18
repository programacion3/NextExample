import { title } from "@/components/primitives";
import DefaultLayout from "@/layouts/default";
import { Cobranza, Credit } from "@/types/credit";
import { useState } from "react";
import { useGetCobranzaBBVAQuery } from "@/store/features/bancoSlice";
import { useMemo } from "react";
import { ReusableTable } from "@/components/table/ReusableTable";
import {Spinner} from "@heroui/spinner";

type CreditRow = Cobranza & {
  id: string;
};

const columns = [
  { key: "Folio", label: "Folio" },
  { key: "Sucursal", label: "Sucursal" },
  { key: "Credito", label: "Credito" },
  { key: "Deposito", label: "Deposito" },
  
];



export default function DocsPage() {
  const [fecha1] = useState("2026-01-05");
  const [fecha2] = useState("2026-01-09");

  const { data, isLoading, isError, error } =  useGetCobranzaBBVAQuery({
    fecha1,
    fecha2,
  });

  const rows: CreditRow[] = useMemo(() => {
    if (!data) return [];

    return data.map((item: Cobranza, index: number) => ({
      id: `${item.Credito}-${item.Folio}-${index}`,
      ...item,
    }));
  }, [data]);

  if (isLoading) {
    return (
      <DefaultLayout>
        <Spinner color="warning" size="lg" label="cargando"/>
      </DefaultLayout>  
    );
  }

  if (isError) {
    return (
      <DefaultLayout>
        <div>
          Error al cargar depósitos:{" "}
          {error && "status" in error ? String(error.status) : "Error desconocido"}
        </div>
      </DefaultLayout>
    );
  }

  return (
    <DefaultLayout>
      <div>
        <ReusableTable
          ariaLabel="Tabla de depósitos BBVA"
          columns={columns}
          rows={rows}
          emptyContent="No hay depósitos en ese rango"
          renderCell={(row, columnKey) => {
            const value = row[columnKey as keyof CreditRow];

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
    </DefaultLayout>
  );
}
