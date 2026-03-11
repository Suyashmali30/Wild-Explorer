package com.project.trek_project.Controller;


import com.project.trek_project.Entity.Booking;
import com.project.trek_project.Service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:3000")
public class BookingController {

    @Autowired
    private BookingService bookingService;
    @PostMapping
    public Booking createBooking(@RequestBody Booking booking){
        return bookingService.saveBooking(booking);
    }

}
