import { SelectField } from '../ui/SelectField'

const sortOptions = [
  { value: 'highest', label: 'Highest rated' },
  { value: 'lowest', label: 'Lowest rated' },
] as const

export type DiscoverFilterValues = {
  genre: string
  year: string
  sort: (typeof sortOptions)[number]['value']
}

type Props = {
  genres: string[]
  years: number[]
  values: DiscoverFilterValues
  onChange: (values: DiscoverFilterValues) => void
}

export function DiscoverFilters({ genres, years, values, onChange }: Props) {
  return (
    <div className="discover-filters" role="group" aria-label="Filter and sort films">
      <SelectField
        label="Genre"
        value={values.genre}
        options={[{ value: '', label: 'All genres' }, ...genres.map((genre) => ({ value: genre, label: genre }))]}
        onValueChange={(genre) => onChange({ ...values, genre })}
      />
      <SelectField
        label="Release year"
        value={values.year}
        options={[
          { value: '', label: 'All years' },
          ...years.map((year) => ({ value: String(year), label: String(year) })),
        ]}
        onValueChange={(year) => onChange({ ...values, year })}
      />
      <SelectField
        label="Sort"
        value={values.sort}
        options={sortOptions}
        onValueChange={(sort) => onChange({ ...values, sort })}
      />
    </div>
  )
}
