import { NextApiHandler, NextApiRequest, NextApiResponse } from 'next'
import path from 'path'
import fs from 'fs'

const handler: NextApiHandler = (req, res) => {
	if (process.env.NODE_ENV === 'production') {
		try {
			const s1 = path.resolve('../logs/_service/' + process.env.SERVICE_CHECK_TARGET)
			const b = fs.existsSync(s1)
			if (b) {
				const s = fs.readFileSync(s1, 'utf-8')
				res.send(s)
			} else {
				res.send('OK')
			}
		} catch (e) {
			console.error(e)
			res.send('OK')
		}
	} else {
		res.send('OK')
	}
}
export default handler
