
const post = (model) => async (req, resp) => {
    try {
        const items = await model.create(req.body)
        return resp.status(201).send(items)
    }
    catch (e) {
        return resp.status(500).send(e.message)
    }
}



const GetAll = (model) => async (req, resp) => {
    try {
        const items = await model.find().lean().exec()
        return resp.send(items)
    }
    catch (e) {
        return resp.status(500).send("This error in Crud Controller in GetAll Methdod", e.message)
    }
}


const GetOne = (model) => async (req, resp) => {
    try {
        const items = await model.findById(req.params.id).lean().exec()

        return resp.send(items)

    }
    catch (e) {
        return resp.status(500).send("This error in Crud Controller in GetOne Methdod", e.message)
    }
}


const update = (model) => async (req, resp) => {
    try {
        const item = await model.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
        });

        return resp.send(item);
    } catch (err) {
        return resp.status(500).send("This error in Crud Controller in Update Methdod", err.message);
    }
};

const Delete = (model) => async (req, resp) => {
    try {
        const item = await model.findByIdAndDelete(req.params.id);

        return resp.send({ message: "Item deleted Succeffully", item });
    } catch (err) {
        return resp.status(500).send("This error in Crud Controller in Update Methdod", err.message);
    }
};




module.exports = (model) => {
    return {
        post: post(model),
        GetAll: GetAll(model),
        GetOne: GetOne(model),
        update: update(model),
        Delete: Delete(model)
    }
}