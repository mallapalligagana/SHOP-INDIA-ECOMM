package com.mallu.util;

import java.io.UnsupportedEncodingException;
import java.security.Principal;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Component;

import com.mallu.entity.ProductOrder;
import com.mallu.entity.UserDtls;
import com.mallu.service.UserService;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import jakarta.servlet.http.HttpServletRequest;

@Component
public class CommonUtil {

	@Autowired
	private JavaMailSender mailSender;
	
	@Autowired
	private UserService userService;
	
	
	public Boolean sendSignUpConfirmationMail(UserDtls user) throws Exception {
	    if (user == null || user.getEmail() == null) {
	        throw new IllegalArgumentException("Invalid user data");
	    }

	    MimeMessage message = mailSender.createMimeMessage();
	    MimeMessageHelper helper = new MimeMessageHelper(message, true);

	    helper.setFrom("mallikarjunjamadar777@gmail.com", "Shop INDIA E-Com");
	    helper.setTo(user.getEmail());

	    String msg = "<p>Hello [[name]],</p>"
	            + "<p>Welcome to <b>Shop INDIA E-Com</b>! 🛒</p>"
	            + "<p>Your account has been created successfully.</p>"
	            + "<hr/>"
	            + "<p>You can now log in and start shopping with us.</p>"
	            + "<p>Cheers,<br/>Team <b>Shop INDIA E-Com</b></p>";

	    msg = msg.replace("[[name]]", user.getName());

	    helper.setSubject("Welcome to Shop INDIA E-Com 🎉");
	    helper.setText(msg, true);

	    mailSender.send(message);
	   // System.out.println("Signup confirmation mail sent to: " + user.getEmail());

	    return true;
	}

	

	public Boolean sendMail(String url, String reciepentEmail) throws UnsupportedEncodingException, MessagingException {

		MimeMessage message = mailSender.createMimeMessage();
		MimeMessageHelper helper = new MimeMessageHelper(message);

		helper.setFrom("mallikarjunjamadar777@gmail.com", "Shop INDIA E-Com");
		helper.setTo(reciepentEmail);

		String content = "<p>Hello Dear Customer,</p>" 
		+ "<p>You have requested to reset your password.</p>"
		+ "<p>Click the below link to change your password:</p>" 
		+ "<p><a href=\"" + url
		+ "\">Change my password</a></p>";
		helper.setSubject("User Password Reset");
		helper.setText(content, true);
		mailSender.send(message);
		return true;
	}

	public static String generateUrl(HttpServletRequest request) {

		// http://localhost:8080/forgot-password
		String siteUrl = request.getRequestURL().toString();

		return siteUrl.replace(request.getServletPath(), "");
	}
		
	public Boolean sendMailForProductOrder(ProductOrder order,String status) throws Exception
	{
		
		if (order == null || order.getOrderAddress() == null || order.getProduct() == null) {
	        throw new IllegalArgumentException("Invalid order data");
	    }
		
		//System.out.println("Trying to send mail to: " + order.getOrderAddress().getEmail());
		
		 MimeMessage message = mailSender.createMimeMessage();
		 MimeMessageHelper helper = new MimeMessageHelper(message, true);

		 helper.setFrom("mallikarjunjamadar777@gmail.com", "Shop INDIA E-Com");
		 helper.setTo(order.getOrderAddress().getEmail());
		
		 String msg = "<p>Hello Dear [[name]],</p>"
		            + "<p>Thank you for your order. Current status: <b>[[orderStatus]]</b>.</p>"
		            + "<p><b>Product Details:</b></p>"
		            + "<p>Name : [[productName]]</p>"
		            + "<p>Category : [[category]]</p>"
		            + "<p>Quantity : [[quantity]]</p>"
		            + "<p>Price : ₹[[price]]</p>"
		            + "<p>Payment Type : [[paymentType]]</p>"
		            + "<hr/>"
		            + "<p>We appreciate your shopping with us! 🚚💨</p>"
		            + "<p>Team <b>Shop INDIA E-Com</b></p>";
		
		    msg = msg.replace("[[name]]", order.getOrderAddress().getFirstName());
		    msg = msg.replace("[[orderStatus]]", status);
		    msg = msg.replace("[[productName]]", order.getProduct().getTitle());
		    msg = msg.replace("[[category]]", order.getProduct().getCategory());
		    msg = msg.replace("[[quantity]]", String.valueOf(order.getQuantity()));
		    msg = msg.replace("[[price]]", String.valueOf(order.getPrice()));
		    msg = msg.replace("[[paymentType]]", order.getPaymentType());

		   
		    helper.setSubject("Product Ordered Delivery Status");
		    helper.setText(msg, true);

		    mailSender.send(message);
		    
		   // System.out.println("Mail sent successfully ✅");

		    return true;
	}
	
	public UserDtls getLoggedInUserDetails(Principal p) {
		String email = p.getName();
		UserDtls userDtls = userService.getUserByEmail(email);
		return userDtls;
	}
	

}
