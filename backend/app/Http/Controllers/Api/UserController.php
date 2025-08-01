<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class UserController extends Controller
{
    public function index()
    {
        return response()->json(User::all());
    }

    public function show($id)
    {
        $user = User::findOrFail($id);
        return response()->json($user);
    }
    
    public function store(Request $request)
    {
        // Validate incoming request
        $validated = $request->validate([
            'first_name' => 'required|string|max:255',
            'full_name'  => 'required|string|max:255',
            'email'      => 'required|email|unique:users,email',
            'role'       => ['required', Rule::in(['Client', 'Admin'])],
        ]);

        // Create new user
        $user = User::create([
            'first_name' => $validated['first_name'],
            'name'       => $validated['full_name'], // assuming 'name' column exists
            'email'      => $validated['email'],
            'password'   => "Welcome@123", // Set a default password or send email invite
            'role'       => $validated['role'],     // Make sure this column exists in your users table
        ]);

        return response()->json([
            'message' => 'Utilisateur créé avec succès.',
            'user' => $user,
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $user = User::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email'      => 'required|email',
            'role'       => ['required', Rule::in(['Client', 'Admin'])],
        ]);

        $user->update($validated);

        return response()->json($user);
    }

    public function destroy($id)
    {
        $user = User::findOrFail($id);
        $user->delete();

        return response()->json(['message' => 'User deleted successfully']);
    }

}
