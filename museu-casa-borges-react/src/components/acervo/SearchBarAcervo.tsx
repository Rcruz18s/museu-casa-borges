"use client"

import { Search } from "lucide-react"
import { Button, Input, Select } from "antd"

export type AcervoFilterValues = {
  keyword: string
  material: string
  period: "qualquer" | "antigo" | "moderno" | "recente"
}

export type AcervoMaterialOption = {
  value: string
  label: string
}

type Props = {
  values: AcervoFilterValues
  materialOptions: AcervoMaterialOption[]
  onChange: (patch: Partial<AcervoFilterValues>) => void
  onSearch?: () => void
}

export default function SearchBarAcervo({
  values,
  materialOptions,
  onChange,
  onSearch,
}: Props) {
  const periodOptions = [
    { value: "qualquer" as const, label: "Qualquer período" },
    { value: "antigo" as const, label: "Anterior a 1950" },
    { value: "moderno" as const, label: "1950-2000" },
    { value: "recente" as const, label: "2000 em diante" },
  ]

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5 shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 items-end">
        <div className="md:col-span-5">
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500">
            Palavra-chave
          </label>
          <Input
            size="large"
            placeholder="Ex.: Barra do Bugres, artesanato, fotos"
            value={values.keyword}
            onChange={(e) => onChange({ keyword: e.target.value })}
            allowClear
          />
        </div>

        <div className="md:col-span-3">
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500">
            Coleção
          </label>
          <Select
            size="large"
            className="w-full"
            value={values.material}
            onChange={(value) => onChange({ material: value })}
            options={materialOptions}
          />
        </div>

        <div className="md:col-span-2">
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500">
            Período
          </label>
          <Select
            size="large"
            className="w-full"
            value={values.period}
            onChange={(value) =>
              onChange({ period: value as AcervoFilterValues["period"] })
            }
            options={periodOptions}
          />
        </div>

        <div className="md:col-span-2">
          <Button
            type="primary"
            size="large"
            className="w-full !bg-[var(--museu-red)] hover:!bg-red-700 !border-none !font-semibold flex items-center justify-center gap-2"
            onClick={onSearch}
          >
            <Search className="w-4 h-4" />
            <span>Filtrar</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
