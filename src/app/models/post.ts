/**
 * Post interface for blog content
 * Used with AnalogJS 2.0 Content Resources
 */
export interface PostAttributes {
    title: string;
    slug: string;
    description: string;
    publishedDate: string;
    coverImage?: string;
    author?: string;
    tags?: string[];
    featured?: boolean;
}

export interface Post {
    attributes: PostAttributes;
    content: string;
    slug: string;
}
