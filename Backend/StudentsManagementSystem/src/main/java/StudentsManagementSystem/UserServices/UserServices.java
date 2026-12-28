
package StudentsManagementSystem.UserServices;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import StudentsManagementSystem.Exceptions.DuplicateResourceException;
import StudentsManagementSystem.Exceptions.InvalidCredentialsException;
import StudentsManagementSystem.UserDTO.AdminRequest;
import StudentsManagementSystem.UserDTO.LoginRequest;
import StudentsManagementSystem.UserDTO.LoginResponse;
import StudentsManagementSystem.UserDTO.UserRequest;
import StudentsManagementSystem.UserDTO.UserResponse;
import StudentsManagementSystem.UserModel.AdminModel;
import StudentsManagementSystem.UserModel.UserModel;
import StudentsManagementSystem.UserRepository.UserRepository;
import StudentsManagementSystem.AdminRepository.AdminRepository;

@Service
public class UserServices {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtService jwtService;

    // USER Registration
    public UserResponse registerUser(UserRequest userRequest) {

        checkDuplicate(userRequest.getUsername(), userRequest.getEmail());

        UserModel userModel = new UserModel();

        userModel.setUsername(userRequest.getUsername());
        userModel.setEmail(userRequest.getEmail());
        userModel.setPassword(passwordEncoder.encode(userRequest.getPassword()));
        userModel.setRole("USER");

        UserModel response = userRepository.save(userModel);

        return convertToUserResponse(response);
    }

    // ADMIN Registration
    public UserResponse registerAdmin(AdminRequest adminRequest) {

        checkDuplicate(adminRequest.getUsername(), adminRequest.getEmail());

        AdminModel adminModel = new AdminModel();

        adminModel.setUsername(adminRequest.getUsername());
        adminModel.setEmail(adminRequest.getEmail());
        adminModel.setPassword(passwordEncoder.encode(adminRequest.getPassword()));
        adminModel.setRole("ADMIN");
        adminModel.setAdminId(adminRequest.getAdminId());

        AdminModel response = adminRepository.save(adminModel);

        return convertToAdminResponse(response);
    }

    // Check duplicate username and email in both collections
    private void checkDuplicate(String username, String email) {

        if (userRepository.existsByUsername(username)
                || adminRepository.existsByUsername(username)) {

            throw new DuplicateResourceException("Username already exists");
        }

        if (userRepository.existsByEmail(email)
                || adminRepository.existsByEmail(email)) {

            throw new DuplicateResourceException("Email already exists");
        }
    }

    // USER and ADMIN Login
    public LoginResponse loginUser(LoginRequest loginRequest) {

        String username = loginRequest.getUsername();

        UserModel user = userRepository.findByUsername(username);

        String password;
        String role;

        if (user != null) {

            password = user.getPassword();
            role = user.getRole();

        } else {

            AdminModel admin = adminRepository.findByUsername(username);

            if (admin == null) {
                throw new InvalidCredentialsException("Invalid username or password");
            }

            password = admin.getPassword();
            role = admin.getRole();
        }

        if (!passwordEncoder.matches(loginRequest.getPassword(), password)) {

            throw new InvalidCredentialsException("Invalid username or password");
        }

        String token = jwtService.generateToken(username, role);

        LoginResponse response = new LoginResponse();

        response.setToken(token);
        response.setUsername(username);
        response.setRole(role);

        return response;
    }

    // Convert USER response
    private UserResponse convertToUserResponse(UserModel user) {

        UserResponse response = new UserResponse();

        response.setId(user.getId());
        response.setUsername(user.getUsername());
        response.setEmail(user.getEmail());
        response.setRole(user.getRole());

        return response;
    }

    // Convert ADMIN response
    private UserResponse convertToAdminResponse(AdminModel admin) {

        UserResponse response = new UserResponse();

        response.setId(admin.getId());
        response.setUsername(admin.getUsername());
        response.setEmail(admin.getEmail());
        response.setRole(admin.getRole());

        return response;
    }
}
