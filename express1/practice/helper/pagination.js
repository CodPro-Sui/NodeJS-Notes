
const pagination = async (op) =>{
 const {source,limit = 2,page = 1,filter = {},select = ""} = op;
 

 const skip = (page - 1) * limit;

 const query = await source.find(filter).select(select).skip(skip).limit(limit);
 const docs = await source.countDocuments(filter);

 return {
    docs: query,
    total: docs,
    limit,
    pages: Math.ceil(docs / limit),
    page,
    counter: skip + 1,
    hasPreviousPage: page > 1,
    hasNextPage: page * limit < docs,
    previousPage: page > 1? page - 1: null,
    nextPage: page * limit < docs ? page + 1: null
 }

}

export default pagination