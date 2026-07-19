/**
 * Create a blog application using MVC architecture pattern
 * 1. View
 * 2. Controller
 * 3. Model
 */

// * https://drive.google.com/file/d/1oKEaL_-2SnfeRIJUDzX7WNEOtqqcMTJ0/view

// Model
class Blog {
  private title: string;
  private author: string;
  private content: string;
  private createdAt: Date;

  constructor(title: string, author: string, content: string, createdAt: Date) {
    this.title = title;
    this.author = author;
    this.content = content;
    this.createdAt = createdAt;
  }

  public setTitle(title: string) {
    this.title = title;
  }
  public getTitle() {
    return this.title;
  }
  public setAuthor(author: string) {
    this.author = author;
  }
  public getAuthor() {
    return this.author;
  }
  public setContent(content: string) {
    this.content = content;
  }
  public getContent() {
    return this.content;
  }
  public setCreatedAt(createdAt: Date) {
    this.createdAt = createdAt;
  }
  public getCreatedAt() {
    return this.createdAt;
  }
}

// View
class BlogView {
  public displayBlog(blog: Blog) {
    console.log("========================");
    console.log("Title : " + blog.getTitle());
    console.log("Author : " + blog.getAuthor());
    console.log("Content : " + blog.getContent());
    console.log("Created At : " + blog.getCreatedAt());
    console.log("========================");
  }
}

// Controller
class BlogController {
  private blog: Blog;
  private view: BlogView;

  constructor(blog: Blog, view: BlogView) {
    this.blog = blog;
    this.view = view;
  }

  public updateBlog(
    title: string,
    author: string,
    content: string,
    createdAt: Date,
  ) {
    this.blog.setTitle(title);
    this.blog.setAuthor(author);
    this.blog.setContent(content);
    this.blog.setCreatedAt(createdAt);
    this.view.displayBlog(this.blog);
  }
}

// MVC Pattern demo
function main() {
  const blog = new Blog(
    "My First Blog",
    "John Doe",
    "This is the content of my first blog",
    new Date(),
  );

  const view = new BlogView();
  const controller = new BlogController(blog, view);

  controller.updateBlog(
    "My First Blog",
    "John Doe1",
    "This is the content of my first blog",
    new Date(),
  );
}

main();
