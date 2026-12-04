const express= require('express')
const path = require('path')
const uploadDir = path.join(__dirname,'../../uploads/signature')
const db = require('../../db')
const fs = require('fs')
const {verifyToken,requireRole} = require('../../Middleware/authmiddleware')
const bc = require('bcrypt')
const router = express.Router()

router.post('/save/:id_eva',verifyToken,requireRole('กรรมการประเมิน'),async (req,res) => {
    try {
        
        // const {name_doc} = req.body
        const id_member =req.user.id_member
        const id_eva = req.params.id_eva
        const file = req.files?.file
        const maxSize = 10*1024*1024
        if(file.size > maxSize){
            return res.status(400).json({message:"ไฟล์มีขนาดเกิน 10MB"})
        }
        const filename = Date.now() + path.extname(file.name)
        await file.mv(path.join(uploadDir,filename))
        // const [rows] = await db.query(`insert into tb_doc(name_doc,day_doc,file) values(?,CURDATE(),?)`,[name_doc,filename])
        await db.query(`update tb_commit set signature=? where id_member=? and id_eva=?`,[filename,id_member,id_eva])
        const [sumCommit] = await db.query(`select id_commit from tb_commit where signature!='${null}' and status_commit = ? and id_eva=?`,['y',id_eva])
        if(sumCommit.length === 3){
            await db.query(`update tb_eva set status_eva=? where id_eva=?`,[3,id_eva])
        }
        res.json({message:"save success"})
    } catch (error) {
        console.error("error save",error);
        res.status(500).json({message:"Error save"})
    }
})

router.delete('/delete/:id_eva',verifyToken,requireRole('กรรมการประเมิน'),async (req,res) => {
    try {
        

        // const {id_doc} = req.params
        const id_member =req.user.id_member
        const id_eva =req.params.id_eva
        const [[d]] = await db.query(`select signature from tb_commit where id_member = ? and id_eva=?`,[id_member,id_eva])
        if(d.signature){
            const fp = path.join(uploadDir,d.signature)
            if(fs.existsSync(fp)){
                fs.unlinkSync(fp)
            }
        }
        // const [rows] = await db.query(`delete from tb_doc where id_doc = ?`,[id_doc])
        await db.query(`update tb_commit set signature=? where id_member=? and id_eva=?`,[null,id_member,id_eva])
        res.json({message:"delete success"})
        
    } catch (error) {
        console.error("error delete",error);
        res.status(500).json({message:"Error delete"})
    }
})


router.get('/show/:id_eva',verifyToken,requireRole('กรรมการประเมิน'),async (req,res) => {
    try {
        const id_member = req.user.id_member
        const id_eva= req.params.id_eva
        const [rows] = await db.query(`select signature from tb_commit where id_member=? and id_eva=?`,[id_member,id_eva])
        res.json(rows[0])
        
    } catch (error) {
        console.error("error get",error);
        res.status(500).json({message:"Error get"})
    }
})

// router.get('/showC',verifyToken,requireRole('ฝ่ายบุคลากร'),async (req,res) => {
//     try {
        
//         const [rows] = await db.query(`select * from tb_member where role = 'กรรมการประเมิน' order by id_member desc`)
//         res.json(rows)
        
//     } catch (error) {
//         console.error("error get",error);
//         res.status(500).json({message:"Error get"})
//     }
// })

module.exports = router