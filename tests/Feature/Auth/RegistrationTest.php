<?php

test('registration screen can be rendered', function () {
    $response = $this->get('/register');

    $response->assertStatus(200);
});

test('new users can register', function () {
    $response = $this->post('/register', [
        'name' => 'Test User',
        'email' => 'test@example.com',
        'password' => 'password',
        'password_confirmation' => 'password',
        'role' => 'affiliate',
        'phone' => '081234567890',
        'address' => 'Test Address',
    ]);

    $this->assertAuthenticated();
    // Affiliates should be redirected to their dashboard
    $response->assertRedirect(route('affiliate.dashboard', absolute: false));
});
