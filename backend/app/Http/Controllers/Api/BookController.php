<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Book;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use App\Models\BookUniqueCode;
use App\Models\BookAccessUser;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Auth;

class BookController extends Controller
{
    public function index()
    {
        return response()->json(Book::all());
    }

    public function show($id)
    {
        $book = Book::findOrFail($id);
        return response()->json($book);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'category' => 'required|string',
            'version' => 'required|string',
            'publication_date' => 'required|date',
            'book_path' => 'nullable|file|mimes:pdf',
            'book_cover' => 'nullable|image',
        ]);

        $pdfPath = $request->file('book_path')?->store('books/pdf', 'public');
        $imagePath = $request->file('book_cover')?->store('books/images', 'public');

        Book::create([
            'title' => $request->title,
            'category' => $request->category,
            'version' => $request->version,
            'publication_date' => $request->publication_date,
            'book_path' => $pdfPath,
            'book_cover' => $imagePath,
        ]);

        return response()->json(['message' => 'Book created successfully']);
        }

         public function update(Request $request, $id)
        {
            $book = Book::findOrFail($id);

            $validated = $request->validate([
                'title' => 'required|string|max:255',
                'category' => 'required|string',
                'version' => 'required|string',
                'publication_date' => 'required|date',
                'book_path' => 'nullable|file|mimes:pdf',
                'book_cover' => 'nullable|image',
            ]);

            $book->update($validated);

            return response()->json($book);
        }

        public function destroy($id)
        {
            $book = Book::findOrFail($id);
            $book->delete();

            return response()->json(['message' => 'Book deleted successfully']);
        }

        public function storeCodes(Request $request)
        {
            $request->validate([
                'codes' => 'required|array',
                'book_id' => 'nullable|integer'
            ]);

            $insertData = [];

            foreach ($request->codes as $code) {
                $insertData[] = [
                    'book_id' => $request->book_id,
                    'book_code' => $code,
                    'code_status' => 'Disponible',
                    'created_at' => Carbon::now(),
                    'updated_at' => Carbon::now()
                ];
            }

            BookUniqueCode::insert($insertData);

            return response()->json(['message' => 'Codes inserted successfully']);
        }

        public function getCodes($id)
        {
            return response()->json(
                BookUniqueCode::where('book_id', $id)->get()
            );
        }

        public function submitCode(Request $request)
        {
            $request->validate([
                'code' => 'required|string',
                'user_id' => 'required|integer|exists:users,id',
            ]);

            $code = $request->input('code');
            $userId = $request->input('user_id');

            // 1. Check if code exists and is available
            $bookCode = BookUniqueCode::where('book_code', $code)
                        ->where('code_status', 'Disponible')
                        ->first();

            if (!$bookCode) {
                return response()->json(['message' => 'Code invalide ou déjà utilisé.'], 422);
            }

            // 2. Insert into book_access_user
            BookAccessUser::create([
                'user_id' => $userId,
                'book_id' => $bookCode->book_id,
                'book_code' => $bookCode->book_code,
                'book_expiry' => now()->addDays(30), // Example: 30 days access
                'book_status' => 'Actif',
            ]);

            // 3. Mark code as used
            $bookCode->update([
                'code_status' => 'Utilisé',
            ]);

            return response()->json(['message' => 'Accès au livre accordé avec succès.']);
        }

        public function getAccessedBooks(Request $request)
        {
            $userId = Auth::id(); 

            $books = Book::select('books.id', 'title', 'cover_image', 'edition', 'page_count', 'type', 'book_access_user.access_until')
                ->join('book_access_user', 'books.id', '=', 'book_access_user.book_id')
                ->where('book_access_user.user_id', $userId)
                ->get();

            return response()->json($books);
        }
}
