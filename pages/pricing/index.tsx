import { useMemo, useState } from "react";
import DefaultLayout from "@/layouts/default";
import { title } from "@/components/primitives";

import { Card, CardBody, CardHeader } from "@heroui/card";
import { Input, Textarea } from "@heroui/input";
import { Button } from "@heroui/button";
import { Switch } from "@heroui/switch";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
} from "@heroui/table";
import { Chip } from "@heroui/chip";
import { Divider } from "@heroui/divider";

import {
  useCreateItemMutation,
  useDeleteItemMutation,
  useGetItemsQuery,
  useUpdateItemMutation,
} from "@/store/features/itemSlice"
import type { CreateItemDto, Item } from "@/types/item";

type FormState = {
  nombre: string;
  descripcion: string;
  precio: string;
  disponible: boolean;
};

const initialForm: FormState = {
  nombre: "",
  descripcion: "",
  precio: "",
  disponible: true,
};

export default function DocsPage() {
  const { data: items = [], isLoading, isFetching } = useGetItemsQuery();
  const [createItem, { isLoading: isCreating }] = useCreateItemMutation();
  const [updateItem, { isLoading: isUpdating }] = useUpdateItemMutation();
  const [deleteItem, { isLoading: isDeleting }] = useDeleteItemMutation();

  const [form, setForm] = useState<FormState>(initialForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<FormState>(initialForm);

  const loadingState = useMemo(
    () => isLoading || isFetching || isCreating || isUpdating || isDeleting,
    [isLoading, isFetching, isCreating, isUpdating, isDeleting]
  );

  const handleChange = (key: keyof FormState, value: string | boolean) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleEditChange = (key: keyof FormState, value: string | boolean) => {
    setEditForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleCreate = async () => {
    if (!form.nombre.trim() || !form.precio.trim()) return;

    const payload: CreateItemDto = {
      nombre: form.nombre,
      descripcion: form.descripcion || null,
      precio: Number(form.precio),
      disponible: form.disponible,
    };

    try {
      await createItem(payload).unwrap();
      setForm(initialForm);
    } catch (error) {
      console.error("Error al crear item:", error);
    }
  };

  const startEdit = (item: Item) => {
    setEditingId(item.id);
    setEditForm({
      nombre: item.nombre,
      descripcion: item.descripcion || "",
      precio: String(item.precio),
      disponible: item.disponible,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm(initialForm);
  };

  const saveEdit = async (id: number) => {
    try {
      await updateItem({
        id,
        nombre: editForm.nombre,
        descripcion: editForm.descripcion || null,
        precio: Number(editForm.precio),
        disponible: editForm.disponible,
      }).unwrap();

      cancelEdit();
    } catch (error) {
      console.error("Error al actualizar item:", error);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteItem(id).unwrap();
    } catch (error) {
      console.error("Error al eliminar item:", error);
    }
  };

  return (
    <DefaultLayout>
      <section className="flex flex-col gap-8 py-8 md:py-10">
        <div className="flex flex-col items-center justify-center gap-3 text-center">
          <h1 className={title()}>CRUD Demo</h1>
          <p className="max-w-2xl text-default-500">
            Ejemplo completo consumiendo FastAPI con Redux Toolkit Query y HeroUI.
          </p>
        </div>

        <Card className="border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
          <CardHeader className="flex flex-col items-start gap-1">
            <h2 className="text-xl font-bold">Agregar nuevo item</h2>
            <p className="text-sm text-default-500">
              Esta sección usa el mutate del API Slice para demostrar el POST.
            </p>
          </CardHeader>

          <CardBody className="gap-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Input
                label="Nombre"
                placeholder="Ej: Laptop"
                value={form.nombre}
                variant="bordered"
                onValueChange={(value) => handleChange("nombre", value)}
                classNames={{
                  inputWrapper: "bg-white/5 backdrop-blur-md",
                }}
              />

              <Input
                label="Precio"
                placeholder="Ej: 1500"
                type="number"
                value={form.precio}
                variant="bordered"
                onValueChange={(value) => handleChange("precio", value)}
                classNames={{
                  inputWrapper: "bg-white/5 backdrop-blur-md",
                }}
              />
            </div>

            <Textarea
              label="Descripción"
              placeholder="Describe el producto..."
              value={form.descripcion}
              variant="bordered"
              onValueChange={(value) => handleChange("descripcion", value)}
              classNames={{
                inputWrapper: "bg-white/5 backdrop-blur-md",
              }}
            />

            <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-md">
              <div>
                <p className="font-medium">Disponible</p>
                <p className="text-sm text-default-500">
                  Marca si el producto está disponible.
                </p>
              </div>

              <Switch
                isSelected={form.disponible}
                onValueChange={(checked) => handleChange("disponible", checked)}
              />
            </div>

            <div className="flex justify-end">
              <Button
                color="primary"
                variant="shadow"
                isLoading={isCreating}
                onPress={handleCreate}
                className="backdrop-blur-md"
              >
                Crear item
              </Button>
            </div>
          </CardBody>
        </Card>

        <Card className="border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
          <CardHeader className="flex flex-col items-start gap-1">
            <h2 className="text-xl font-bold">Listado del CRUD</h2>
            <p className="text-sm text-default-500">
              Consulta, edición y eliminación de registros.
            </p>
          </CardHeader>

          <CardBody>
            <Table
              aria-label="Tabla CRUD de items"
              removeWrapper
              classNames={{
                th: "bg-white/5 text-default-500 backdrop-blur-md",
                td: "border-b border-white/5",
              }}
            >
              <TableHeader>
                <TableColumn>ID</TableColumn>
                <TableColumn>NOMBRE</TableColumn>
                <TableColumn>DESCRIPCIÓN</TableColumn>
                <TableColumn>PRECIO</TableColumn>
                <TableColumn>DISPONIBLE</TableColumn>
                <TableColumn>ACCIONES</TableColumn>
              </TableHeader>

              <TableBody
                emptyContent={loadingState ? "Cargando..." : "No hay items registrados."}
                items={items}
              >
                {(item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.id}</TableCell>

                    <TableCell>
                      {editingId === item.id ? (
                        <Input
                          size="sm"
                          value={editForm.nombre}
                          variant="bordered"
                          onValueChange={(value) =>
                            handleEditChange("nombre", value)
                          }
                          classNames={{
                            inputWrapper: "bg-white/5 backdrop-blur-md",
                          }}
                        />
                      ) : (
                        item.nombre
                      )}
                    </TableCell>

                    <TableCell>
                      {editingId === item.id ? (
                        <Textarea
                          size="sm"
                          minRows={1}
                          value={editForm.descripcion}
                          variant="bordered"
                          onValueChange={(value) =>
                            handleEditChange("descripcion", value)
                          }
                          classNames={{
                            inputWrapper: "bg-white/5 backdrop-blur-md",
                          }}
                        />
                      ) : (
                        item.descripcion || "-"
                      )}
                    </TableCell>

                    <TableCell>
                      {editingId === item.id ? (
                        <Input
                          size="sm"
                          type="number"
                          value={editForm.precio}
                          variant="bordered"
                          onValueChange={(value) =>
                            handleEditChange("precio", value)
                          }
                          classNames={{
                            inputWrapper: "bg-white/5 backdrop-blur-md",
                          }}
                        />
                      ) : (
                        `$${item.precio}`
                      )}
                    </TableCell>

                    <TableCell>
                      {editingId === item.id ? (
                        <Switch
                          isSelected={editForm.disponible}
                          onValueChange={(checked) =>
                            handleEditChange("disponible", checked)
                          }
                        />
                      ) : item.disponible ? (
                        <Chip color="success" variant="flat">
                          Sí
                        </Chip>
                      ) : (
                        <Chip color="danger" variant="flat">
                          No
                        </Chip>
                      )}
                    </TableCell>

                    <TableCell>
                      <div className="flex flex-wrap gap-2">
                        {editingId === item.id ? (
                          <>
                            <Button
                              size="sm"
                              color="primary"
                              variant="shadow"
                              onPress={() => saveEdit(item.id)}
                              isLoading={isUpdating}
                            >
                              Guardar
                            </Button>
                            <Button
                              size="sm"
                              variant="bordered"
                              onPress={cancelEdit}
                            >
                              Cancelar
                            </Button>
                          </>
                        ) : (
                          <>
                            <Button
                              size="sm"
                              color="warning"
                              variant="flat"
                              onPress={() => startEdit(item)}
                            >
                              Editar
                            </Button>
                            <Button
                              size="sm"
                              color="danger"
                              variant="flat"
                              onPress={() => handleDelete(item.id)}
                              isLoading={isDeleting}
                            >
                              Eliminar
                            </Button>
                          </>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>

            <Divider className="my-6 opacity-20" />

            <div className="flex items-center justify-between text-sm text-default-500">
              <span>Total de items: {items.length}</span>
              <span>Estado: {loadingState ? "sincronizando..." : "listo"}</span>
            </div>
          </CardBody>
        </Card>
      </section>
    </DefaultLayout>
  );
}