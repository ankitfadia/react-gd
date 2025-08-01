<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BookAccessUser extends Model
{
    use HasFactory;

    protected $table = 'book_access_user';

    protected $fillable = ['user_id', 'book_id', 'book_code', 'book_expiry', 'book_status'];


}
