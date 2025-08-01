<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BookUniqueCode extends Model
{
    use HasFactory;

    protected $table = 'book_unique_codes';

    protected $fillable = [
        'book_id',
        'book_code',
        'code_status',
        'created_at',
        'updated_at',
    ];

}
