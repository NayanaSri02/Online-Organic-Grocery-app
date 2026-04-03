package com.organic.grocery.serviceimpl;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.organic.grocery.model.Feedback;
import com.organic.grocery.repository.FeedbackRepository;
import com.organic.grocery.service.FeedbackService;

@Service
public class FeedbackServiceImpl implements FeedbackService {

    @Autowired
    private FeedbackRepository repository;

    @Override
    public Feedback addFeedback(Feedback feedback) {
        return repository.save(feedback);
    }

    @Override
    public List<Feedback> getAllFeedback() {
        return repository.findAll();
    }

    @Override
    public List<Feedback> getByProductId(Long productId) {
        return repository.findByProductId(productId);
    }
}
