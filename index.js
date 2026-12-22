import express from 'express'

const app= express()
const port= process.env.PORT ?? 8000

app.get('/', (req, res) => { 
    return res.json({message: "Welcome to this boring repo", status: "So deep into stalking my account u find this"});
})

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})