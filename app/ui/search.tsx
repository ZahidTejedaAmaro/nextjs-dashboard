"use client";

import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";

export default function Search({ placeholder }: { placeholder: string }) {
  const searchParams = useSearchParams(); // Obtiene los parámetros actuales de la URL.
  const pathname = usePathname(); // Obtiene la ruta actual, sin los parámetros.
  const { replace } = useRouter(); // Permite cambiar la URL sin agregar una nueva entrada al historial.

  const handleSearch = useDebouncedCallback((term: string) => {
    console.log(`Searching... ${term}`);

    const params = new URLSearchParams(searchParams); // Crea una copia de los parámetros actuales.

    params.set("page", "1");
    if (term) {
      params.set("query", term); // Agrega o actualiza el parámetro "query" con el texto escrito.
    } else {
      params.delete("query"); // Elimina "query" si el campo está vacío.
    }

    replace(`${pathname}?${params.toString()}`); // Actualiza la URL con la ruta y los parámetros modificados.
  }, 300);

  return (
    <div className="relative flex flex-1 flex-shrink-0">
      <label htmlFor="search" className="sr-only">
        Search
      </label>
      <input
        className="peer block w-full rounded-md border border-gray-200 py-[9px] pl-10 text-sm outline-2 placeholder:text-gray-500"
        placeholder={placeholder}
        onChange={(e) => {
          handleSearch(e.target.value);
        }}
        defaultValue={searchParams.get("query")?.toString()}
      />
      <MagnifyingGlassIcon className="absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
    </div>
  );
}
