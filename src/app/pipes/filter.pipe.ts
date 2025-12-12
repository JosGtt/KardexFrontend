import { Pipe, PipeTransform } from '@angular/core';

export interface prueba{
    id : number;
    nom : string;
}
@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {
          // value del Array  // arg es el valor a comparar 
  transform(value: prueba[], arg: String): any {

      if (arg == '' || arg.length < 3 ) return value; 
      const resultPosts = [];
      for(var post of value){
        var nombre = post
      // TODO Sergio filtrado cuando empieze con un solo caracter
      // Converir el dato a minusculas con toLowerCase()
      if (post.nom.toLowerCase().indexOf(arg.toLowerCase()) > -1 ){
        console.log('entra'); 
        resultPosts.push(post); 
      }

      
    }
    return resultPosts;
   // }
    
   }

   /*
    // Filtrado cuando empieze con un solo caracter 
    for(const post of value){
     
      // Converir el dato a minusculas con toLowerCase()
      if (post.nom.toLowerCase().indexOf(arg.toLowerCase()) > -1 ){
        console.log('entra'); 
        resultPosts.push(post); 
      }
    }
   */ 

}
