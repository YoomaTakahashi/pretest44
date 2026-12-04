const express= require('express')
const db = require('../../db')
const {verifyToken,requireRole} = require('../../Middleware/authmiddleware')
const bc = require('bcrypt')
const crypto = require('crypto')
const router = express.Router()

router.post('/save',verifyToken,requireRole('ฝ่ายบุคลากร'),async (req,res) => {
    try {
        
        const {fname,lname,email,username,password,role} = req.body
        if(!password){
            return res.status(400).json({message:'กรุณากรอกรหัสผ่านเพื่อบันทีก'})
        }
        const hash = await bc.hash(password,10)
        const [rows] = await db.query(`insert into tb_member(fname,lname,email,username,password,role,statusPw) values(?,?,?,?,?,'ผู้รับการประเมิน','n')`,[fname,lname,email,username,hash])
        res.json({rows,message:"save success"})
    } catch (error) {
        console.error("error save",error);
        res.status(500).json({message:"Error save"})
    }
})

router.put('/',verifyToken,requireRole('ผู้รับการประเมินผล'),async (req,res) => {
    try {
        
        // const {id_member} = req.params
        const id_member = req.user.id_member
        const {fname,lname,email,username,password,role} = req.body
        if(password && password.trim()){
            const hash = await bc.hash(password,10)
            const [rows] = await db.query(`update tb_member set fname=?,lname=?,email=?,username=?,password=? where id_member = ?`,[fname,lname,email,username,hash,id_member])
            res.json({rows,message:"update success"})
        }else{
            const [rows] = await db.query(`update tb_member set fname=?,lname=?,email=?,username=? where id_member = ?`,[fname,lname,email,username,id_member])
            res.json({rows,message:"update success"})
        }
        
    } catch (error) {
        console.error("error update",error);
        res.status(500).json({message:"Error update"})
    }
})

router.get('/',verifyToken,requireRole('ผู้รับการประเมินผล'),async (req,res) => {
    try {
        

        // const {id_member} = req.params
        const id_member = req.user.id_member
        const [rows] = await db.query(`select id_member,fname,lname,email,username,role from tb_member where id_member = ?`,[id_member])
        res.json(rows[0])
        
    } catch (error) {
        console.error("error get",error);
        res.status(500).json({message:"Error get"})
    }
})



module.exports = router