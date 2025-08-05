$(document).ready(function(){
    $('#btn-start').click(function(){
        $('form').slideDown()
    })
    
    $('#btn-reset').on('click', function(){
        $('form').slideUp();
    })

    $('form').on('submit', function(e){
        e.preventDefault()
        const novaImagem = $('#enderecoNovaImagem').val()
        const novoItem = $('<li style = "display: none";></li>')
        $(`<img src="${novaImagem}" />`).appendTo(novoItem);
        $(`<div class="image-link">
            <a href="${novaImagem}" target="_blank" >Ver imagem em tamanho real</a>
        </div>`).appendTo(novoItem);
        $(novoItem).appendTo('ul');
        $(novoItem).fadeIn(1250);
        $('#enderecoNovaImagem').val('')
    })
})
