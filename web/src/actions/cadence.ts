'use server'

import { readFile } from 'node:fs/promises'
import path from 'node:path'

export async function getPaygSetupAllowanceCadence(): Promise<string> {
	const filePath = path.resolve(process.cwd(), 'cadence/transactions/payg_setup_allowance.cdc')
	return await readFile(filePath, 'utf8')
} 