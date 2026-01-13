package pt.example.banking.api.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import pt.example.banking.domain.exceptions.AccountNotFoundException;
import pt.example.banking.domain.model.Account;
import pt.example.banking.domain.service.AccountService;

@RestController
@RequiredArgsConstructor
@RequestMapping("api/v1/accounts")
public class AccountController {

    private final AccountService service;

    @PostMapping("/transfer")
    public String transfer(@RequestParam Long fromId,
                           @RequestParam Long toId,
                           @RequestParam double amount) {
        double fee = service.transfer(fromId, toId, amount);
        return "Transfer successful! Fee: " + fee;
    }

    @GetMapping("/{id}")
    public Account Ac_get(@PathVariable long id)
    {
        return service.getAccount(id);
    }

    @GetMapping("/test")
    public String test()
    {
        return "Something";
    }

    @GetMapping("/error")
    public String error()
    {
        return "This is an error";
    }
}
