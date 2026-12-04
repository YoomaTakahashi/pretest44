const express = require('express')
const db = require('../db')
const router = express.Router()
const {verifyToken}= require('../Middleware/authmiddleware')

router.get('/',verifyToken,async(req,res)=>{
    try {
        const id_member =req.user.id_member
        const [rows] = await db.query(`select * from tb_member where id_member=?`,[id_member])
        res.json(rows[0])
    } catch (error) {
     console.error('ERror get',Error)   
     res.status(500).json({message:'Error get'})
    }
})

module.exports = router