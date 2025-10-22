import faqModel from "../model/faqModel.js"

export const listFAQ = async (req,res) => {
    try {
        const data = await faqModel.find({})

        res.status(200).json({
            message: "Daftar FAQ",
            data: data
        })

    } catch (error) {
        res.status(500).json({
            message: error,
            data: null 
        })
    }
}

export const createFAQ = async (req,res) => {
    try {
        const request = req.body
        console.log(request)
        const response = await faqModel.create({
            pertanyaan: request.pertanyaan,
            jawaban: request.jawaban
        })

        res.status(201).json({
            message: "FAQ berhasil ditambahkan",
            data: response
        })
    } catch (error) {
        res.status(500).json({
            pertanyaan: error ,
            jawaban: error,
            // data: null 
        })
    }
}

export const updateFAQ = async (req,res) => {
    try {
        const id = req.params?.id
        const request = req.body

        if(!id) {
            return res.status(500).json({
                message: "Id wajib diisi",
                data: response
            })
        }
        console.log(request)
        const response = await faqModel.findByIdAndUpdate(id, {
            pertanyaan: request.pertanyaan,
            jawaban: request.jawaban
        })

        if(!response) {
            return res.status(500).json({
                message: "FAQ gagal diupdate",
                data: response 
            })
        }

        return res.status(200).json({
                message: "FAQ berhasil diupdate",
                data: response 
            })

    } catch (error) {
        res.status(500).json({
            message: error,
            data: null 
        })
    }
}

export const deleteFAQ = async (req,res) => {
    try {
        const id = req.params.id
        
        if(!id) {
            res.status(204).json({
                message: "Id wajib diisi",
                data: response
            })
        }

        const response = await faqModel.findByIdAndDelete(id)

        if(response) {
            res.status(500).json({
                message: "FAQ berhasil dihapus",
                data: null
            })
        }

        return res.status(404).json({
            message: "FAQ Tidak Ditemukan",
            data: null
        })
    } catch (error) {
        res.status(500).json({
            message : error,
            data: null 
    })
}
}