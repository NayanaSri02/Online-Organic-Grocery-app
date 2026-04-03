package com.organic.grocery.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.organic.grocery.model.Feedback;
import com.organic.grocery.service.FeedbackService;

@RestController
@RequestMapping("/feedback")
@CrossOrigin
public class FeedbackController {

    @Autowired
    private FeedbackService service;

    @PostMapping("/add")
    public Feedback add(@RequestBody Feedback feedback) {
        return service.addFeedback(feedback);
    }

    @GetMapping("/all")
    public List<Feedback> getAll() {
        return service.getAllFeedback();
    }

    @GetMapping("/product/{productId}")
    public List<Feedback> getByProduct(@PathVariable Long productId) {
        return service.getByProductId(productId);
    }
}
