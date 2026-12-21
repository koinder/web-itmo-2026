package ru.itmo.wp.form;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.Size;

public class PostForm {
    @NotBlank(message = "Title is required")
    @Size(max = 60, message = "Title must contain at most 60 characters")
    public String title;

    @NotBlank(message = "Text is required")
    @Size(max = 65000, message = "Text must contain at most 65000 characters")
    public String text;
}
