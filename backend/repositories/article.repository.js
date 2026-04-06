import Article from "../models/article.model.js";

class ArticleRepository {
    async create(data) {
        return Article.create(data);
    }

    async findById(id) {
        return Article.findById(id);
    }

    async updateById(id, data) {
        return Article.findByIdAndUpdate(id, data, { new: true });
    }

    async deleteById(id) {
        return Article.findByIdAndDelete(id);
    }
}

export default new ArticleRepository();