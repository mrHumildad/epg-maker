import React from 'react'
import Ajv from 'ajv'
import addFormats from 'ajv-formats'
import schema from '../../real-epg-schema.json'

const ajv = new Ajv({allErrors:true})
addFormats(ajv)
const validate = ajv.compile(schema)

export default function Validator({channel, programs}){
  const doc = {...channel, days: programs}
  validate(doc)
  // filter out validation errors related to last_updated (root path '/last_updated')
  const allErrors = validate.errors || []
  const errors = allErrors.filter(e => e.instancePath !== '/last_updated')
  const valid = errors.length === 0

  return (
    <section>
      <h2>Validation</h2>
      <pre>{valid ? 'Valid ✅' : 'Invalid ❌'}</pre>
      {!valid && (
        <ul>
          {errors.map((e,i)=>(<li key={i}>{e.instancePath} {e.message}</li>))}
        </ul>
      )}
    </section>
  )
}
