package com.organic.grocery.service;

import java.util.List;
import com.organic.grocery.model.Feedback;

public interface FeedbackService {
    Feedback addFeedback(Feedback feedback);
    List<Feedback> getAllFeedback();
    List<Feedback> getByProductId(Long productId);
}
