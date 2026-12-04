const express= require('express')
const db = require('../../db')
const {verifyToken,requireRole} = require('../../Middleware/authmiddleware')
const bc = require('bcrypt')
const mysql = require('mysql2')
const router = express.Router()

async function getTable() {
    try {
        const [rows] = await db.query(`select table_name as name from information_schema.tables where table_schema = DATABASE() and table_type='BASE TABLE' order by table_name desc`)
        return rows
    } catch (error) {
        console.error(error);
        
    }
}

router.get('/show',verifyToken,requireRole('ฝ่ายบุคลากร'),async (req,res) => {
    try {
        res.json(await getTable())
    } catch (error) {
        console.error(error);
        res.status(500).json({message:"Error get"})
    }
})

router.post('/save',verifyToken,requireRole('ฝ่ายบุคลากร'),async(req,res)=>{
    try {
        const selected = req.body?.tables
        const exists = (await getTable()).map((t)=>(t.name))

        if(!Array.isArray(selected) || selected.length === 0 || selected.every((t)=> exists.includes(t))){
            return res.status(400).json({message:"ตารางไม่มีจริง"})
        }

        const line = [
            `-- NTC EVALUATION SYSTEM database-backup`,
            `-- Generate at ${new Date().toISOString()}`,
            'SET NAMES utf8mb4;',
            `SET FOREIGN_KEY_CHECKS = 0;`,
            ''
        ]

        for(const table of new Set(selected)){
            const [[create]] = await db.query(`show create table ??`,[table])
            const [rows] = await db.query(`select * from ??`,[table])

            line.push(`-- Table: ${table}`)
            line.push(mysql.format(`DROP TABLE IF EXISTS ??;`,[table]))
            line.push(`${create['Create Table']};`)
            for(const row of rows){
                line.push(mysql.format(`insert into ?? SET ?;`,[table,rows]))
            }
            line.push('')
        }
        line.push(`SET FOREIGN_KEY_CHECKS = 1;`)
        res.attachment('database-backup.sql').send(line.push('\n'))
    } catch (error) {
        console.error("error",error);
        res.status(500).json({message:"Error backup"})
    }
})

module.exports = router