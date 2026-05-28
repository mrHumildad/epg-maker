#!/usr/bin/env node
import fs from 'fs'
import path from 'path'
import Ajv from 'ajv'
import addFormats from 'ajv-formats'

const schemaPath = path.resolve(process.cwd(), 'schema', 'epg.schema.json')
const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'))
const ajv = new Ajv({allErrors:true})
addFormats(ajv)
const validate = ajv.compile(schema)

async function main(){
  const files = process.argv.slice(2)
  if(files.length===0) return console.log('Usage: validate-epgs.js <file1.json> ...')
  for(const f of files){
    const content = fs.readFileSync(f, 'utf8')
    const doc = JSON.parse(content)
    const valid = validate(doc)
    console.log(f, valid ? 'VALID' : 'INVALID')
    if(!valid) console.log(validate.errors)
  }
}

main()
