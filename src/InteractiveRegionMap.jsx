import { useState } from 'react'
import { westAfricaRegions } from './westAfricaRegions.js'
import { westAfricaMapCountries, westAfricaMapViewBox } from './westAfricaMapData.js'

export default function InteractiveRegionMap({ alt, language }) {
  const [activeCountry, setActiveCountry] = useState(null)
  const regionById = new Map(westAfricaRegions.map((country) => [country.id, country]))
  const [, , mapWidth, mapHeight] = westAfricaMapViewBox.split(' ').map(Number)
  const activeLabel = regionById.get(activeCountry)?.name[language]

  return (
    <div
      className="region__map"
      role="group"
      aria-label={alt}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') setActiveCountry(null)
      }}
    >
      <svg className="region__map-svg" viewBox={westAfricaMapViewBox} role="group" aria-label={alt}>
        <g aria-hidden="true">
          {westAfricaMapCountries.filter((country) => country.kind === 'context').map((country) => (
            <path key={country.id} d={country.d} className="region__map-context" />
          ))}
        </g>
        {westAfricaMapCountries.filter((country) => country.kind === 'region').map((shape) => {
          const country = regionById.get(shape.id)
          const label = country.name[language] ?? country.name.en
          const active = activeCountry === country.id
          const toggleCountry = () => setActiveCountry((current) => current === country.id ? null : country.id)

          return (
            <g key={country.id}>
              <path
                d={shape.d}
                className={'region__country' + (country.id === 'CPV' ? ' is-island' : '') + (active ? ' is-active' : '')}
                fillRule="evenodd"
                role="button"
                tabIndex="0"
                aria-label={label}
                aria-pressed={active}
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse') setActiveCountry(country.id)
                }}
                onFocus={() => setActiveCountry(country.id)}
                onBlur={() => setActiveCountry(null)}
                onClick={toggleCountry}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    toggleCountry()
                  }
                }}
              />
              {country.id === 'CPV' && (
                <path
                  d={shape.d}
                  className="region__country-hit-area"
                  fill="none"
                  stroke="transparent"
                  strokeWidth="18"
                  pointerEvents="stroke"
                  aria-hidden="true"
                  onPointerEnter={(event) => {
                    if (event.pointerType === 'mouse') setActiveCountry(country.id)
                  }}
                  onClick={toggleCountry}
                />
              )}
            </g>
          )
        })}
      </svg>
      <svg className="region__map-leaders" viewBox={westAfricaMapViewBox} aria-hidden="true">
        {westAfricaRegions.filter((country) => country.callout).map((country) => {
          const [startX, startY] = country.display
          const [endX, endY] = country.label
          const x1 = startX * mapWidth / 100
          const y1 = startY * mapHeight / 100
          const x2 = endX * mapWidth / 100
          const y2 = endY * mapHeight / 100
          const routeX = startX + (country.id === 'BEN' ? -2.5 : 2.5)
          const route = country.callout === 'south'
            ? `M ${x2} ${y2} V ${mapHeight * 0.98} H ${mapWidth * routeX / 100} V ${y1}`
            : `M ${x1} ${y1} H ${x2} V ${y2}`

          return (
            <path
              key={country.id}
              className="region__map-leader"
              d={route}
            />
          )
        })}
      </svg>
      <div className="region__map-labels" aria-hidden="true">
        {westAfricaRegions.map((country) => (
          <span
            key={country.id}
            className={[
              'region__map-label',
              country.compact && 'is-compact',
              country.outside && 'is-outside',
              country.callout && 'is-callout',
              country.callout === 'south' && 'is-callout-south',
              country.id === 'BEN' && 'is-benin',
              country.id === 'SEN' && 'is-senegal',
              activeCountry === country.id && 'is-active',
            ].filter(Boolean).join(' ')}
            style={{
              left: `${(country.display ?? country.label)[0]}%`,
              top: `${(country.display ?? country.label)[1]}%`,
            }}
          >
            {country.name[language] ?? country.name.en}
          </span>
        ))}
      </div>
      {activeLabel && <div className="region__map-active" role="status">{activeLabel}</div>}
    </div>
  )
}
