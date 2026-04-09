$(function() {

	// User Registration validation

	var $userRegister = $("#userRegister");

	$userRegister.validate({

		rules: {
			name: {
				required: true,
				lettersonly: true
			}
			,
			email: {
				required: true,
				space: true,
				email: true
			},
			mobileNumber: {
				required: true,
				space: true,
				numericOnly: true,
				minlength: 10,
				maxlength: 12

			},
			password: {
				required: true,
				space: true

			},
			confirmpassword: {
				required: true,
				space: true,
				equalTo: '#pass'

			},
			address: {
				required: true,
				all: true

			},

			city: {
				required: true,
				space: true

			},
			state: {
				required: true,


			},
			pincode: {
				required: true,
				space: true,
				numericOnly: true

			},
			img: {
				required: true,
			}

		},
		messages: {
			name: {
				required: 'Enter User Name',
				lettersonly: 'Invalid User Name'
			},
			email: {
				required: 'Enter Email Id',
				space: 'Space are not allowed..',
				email: 'Invalid Email Id'
			},
			mobileNumber: {
				required: 'Enter Mobile Number',
				space: 'Space are not allowed..',
				numericOnly: 'Invalid Mobile No.',
				minlength: 'min 10 digit',
				maxlength: 'max 12 digit'
			},

			password: {
				required: 'Enter Password ..',
				space: 'Space are not allowed'

			},
			confirmpassword: {
				required: 'Enter Your Password again..',
				space: 'Space are not allowed',
				equalTo: 'Password mismatch..'

			},
			address: {
				required: 'Enter Address... ',
				all: 'Invalid Address..'

			},

			city: {
				required: 'Enter city name..',
				space: 'Space are not allowed'

			},
			state: {
				required: 'Enter state name',
				space: 'Space are not allowed'

			},
			pincode: {
				required: 'Enter Valid Pincode ',
				space: 'Space are not allowed',
				numericOnly: 'invalid pincode'

			},
			img: {
				required: 'Upload an Image..',
			}
		}
	})


	// Orders Validation code..

	var $orders = $("#orders");

	$orders.validate({
		rules: {
			firstName: {
				required: true,
				lettersonly: true
			},
			lastName: {
				required: true,
				lettersonly: true
			}
			,
			email: {
				required: true,
				space: true,
				email: true
			},
			mobileNo: {
				required: true,
				space: true,
				numericOnly: true,
				minlength: 10,
				maxlength: 12

			},
			address: {
				required: true,
				all: true

			},

			city: {
				required: true,
				space: true

			},
			state: {
				required: true,


			},
			pincode: {
				required: true,
				space: true,
				numericOnly: true

			},
			paymentType: {
				required: true
			}
		},
		messages: {
			firstName: {
				required: 'Enter first name',
				lettersonly: 'Invalid Username'
			},
			lastName: {
				required: 'Enter last name',
				lettersonly: 'Invalid name'
			},
			email: {
				required: 'Enter Valid Email ID',
				space: 'Space are not allowed',
				email: 'Invalid Email Id'
			},
			mobileNo: {
				required: 'Enter Mobile Number..',
				space: 'No Space allowed',
				numericOnly: 'Invalid Mobile no..',
				minlength: 'min 10 digit',
				maxlength: 'max 12 digit'
			}
			,
			address: {
				required: 'Enter Valid Address...',
				all: 'Invalid Adrress'

			},

			city: {
				required: 'Enter city name',
				space: 'Space are not allowed'

			},
			state: {
				required: 'Enter state name ',
				space: 'Space are not allowed'

			},
			pincode: {
				required: 'Enter a valid pincode ',
				space: 'Space are not allowed',
				numericOnly: 'Invalid Pincode'

			},
			paymentType: {
				required: 'Pls.. Select payment type'
			}
		}
	})



	// Login Validation

	var $login = $("#loginForm");

	$login.validate({

		rules: {

			username: {
				required: true,
				email: true
			},

			password: {
				required: true,
				space: true,
				minlength: 4,
				maxlength: 8

			}
		},
		messages: {

			username: {
				required: 'Enter User Email Id.',
				email: 'Invalid User Email Id'

			},
			password: {
				required: 'Password is required',
				space: 'Space are not allowed',
				minlength: 'Password must be at least 4 characters',
				maxlength: 'Password must not exceed 8 characters'

			}
		}
	})

	// Reset Password Validation

	var $resetPassword = $("#resetPassword");

	$resetPassword.validate({

		rules: {
			password: {
				required: true,
				space: true,
				minlength: 4,
				maxlength: 8


			},
			confirmPassword: {
				required: true,
				space: true,
				equalTo: '#pass',
				minlength: 4,
				maxlength: 8
			}
		},
		messages: {
			password: {
				required: 'password must be required',
				space: 'Space are not allowed',
				minlength: 'Password must be at least 4 characters',
				maxlength: 'Password must not exceed 8 characters'

			},
			confirmPassword: {
				required: 'Enter your password again.. ',
				space: 'Space are not allowed',
				equalTo: 'Password mismatch',
				minlength: 'Password must be at least 4 characters',
				maxlength: 'Password must not exceed 8 characters'

			}
		}
	})

	// Reset Password Validation

	var $changePassword = $("#passwordForm");

	$changePassword.validate({

		rules: {

			currentPassword: {
				required: true,
				space: true,
				minlength: 4,
				maxlength: 8

			},
			newPassword: {
				required: true,
				space: true,
				minlength: 4,
				maxlength: 8

			},
			confirmPassword: {
				required: true,
				space: true,
				equalTo: "[name='newPassword']",
				minlength: 4,
				maxlength: 8

			}
		},
		messages: {
			currentPassword: {
				required: "Please enter current password",
				minlength: "Password must be at least 4 characters",
				maxlength: "Password must not exceed 8 characters"
			},
			newPassword: {
				required: "Please enter new password",
				minlength: "Password must be at least 4 characters",
				maxlength: "Password must not exceed 8 characters"
			},
			confirmPassword: {
				required: "Please confirm new password",
				equalTo: "Passwords do not match",
				minlength: "Password must be at least 4 characters",
				maxlength: "Password must not exceed 8 characters"

			}
		}
	})




})

jQuery.validator.addMethod('lettersonly', function(value, element) {
	return /^[^-\s][a-zA-Z_\s-]+$/.test(value);
});

jQuery.validator.addMethod('space', function(value, element) {
	return /^[^-\s]+$/.test(value);
});

jQuery.validator.addMethod('all', function(value, element) {
	return /^[^-\s][a-zA-Z0-9_,.\s-]+$/.test(value);
});


jQuery.validator.addMethod('numericOnly', function(value, element) {
	return /^[0-9]+$/.test(value);
});
